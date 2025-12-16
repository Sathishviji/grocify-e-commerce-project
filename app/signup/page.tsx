"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { validateEmail, validatePassword, validateName, validatePhone, validateOTP } from "@/lib/validation"

type Step = "details" | "verify" | "complete"
type ContactType = "email" | "phone"

export default function SignupPage() {
  const router = useRouter()

  // Step management
  const [step, setStep] = useState<Step>("details")
  const [contactType, setContactType] = useState<ContactType>("email")

  // Form fields
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [otp, setOtp] = useState("")

  // Validation errors
  const [error, setError] = useState("")
  const [nameError, setNameError] = useState("")
  const [emailError, setEmailError] = useState("")
  const [phoneError, setPhoneError] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [otpError, setOtpError] = useState("")

  // Loading states
  const [loading, setLoading] = useState(false)
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)

  // OTP resend timer
  const [resendTimer, setResendTimer] = useState(0)

  const [setupRequired, setSetupRequired] = useState<{ type: string; message: string } | null>(null)

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  // Validation handlers
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setName(value)
    if (value.length > 0) {
      const validation = validateName(value)
      setNameError(validation.valid ? "" : validation.error || "")
    } else {
      setNameError("")
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)
    if (value.length > 0) {
      const validation = validateEmail(value)
      setEmailError(validation.valid ? "" : validation.error || "")
    } else {
      setEmailError("")
    }
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setPhone(value)
    if (value.length > 0) {
      const validation = validatePhone(value)
      setPhoneError(validation.valid ? "" : validation.error || "")
    } else {
      setPhoneError("")
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setPassword(value)
    if (value.length > 0) {
      const validation = validatePassword(value)
      setPasswordError(validation.valid ? "" : validation.error || "")
    } else {
      setPasswordError("")
    }
  }

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6)
    setOtp(value)
    if (value.length > 0) {
      const validation = validateOTP(value)
      setOtpError(validation.valid ? "" : validation.error || "")
    } else {
      setOtpError("")
    }
  }

  // Send OTP
  const handleSendOtp = async () => {
    setError("")
    setSetupRequired(null)
    setSendingOtp(true)

    const contact = contactType === "email" ? email : phone

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, type: contactType, name }),
      })

      const data = await response.json()

      if (data.setupRequired) {
        setSetupRequired({
          type: data.setupType,
          message: data.error,
        })
        return
      }

      if (!response.ok) {
        setError(data.error || "Failed to send OTP")
        return
      }

      setStep("verify")
      setResendTimer(60) // 60 seconds cooldown
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setSendingOtp(false)
    }
  }

  // Verify OTP
  const handleVerifyOtp = async () => {
    setError("")
    setVerifyingOtp(true)

    const contact = contactType === "email" ? email : phone

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, type: contactType, code: otp }),
      })

      const data = await response.json()

      if (!response.ok) {
        setOtpError(data.error || "Invalid OTP")
        return
      }

      // OTP verified, create account
      await handleCreateAccount()
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setVerifyingOtp(false)
    }
  }

  // Create account after OTP verification
  const handleCreateAccount = async () => {
    setLoading(true)

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password,
          verified: true,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Signup failed")
        setStep("details")
        return
      }

      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))

      setStep("complete")

      // Redirect after showing success
      setTimeout(() => {
        router.push("/products")
      }, 2000)
    } catch (err) {
      setError("An error occurred. Please try again.")
      setStep("details")
    } finally {
      setLoading(false)
    }
  }

  // Handle form submission (Step 1)
  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSetupRequired(null)

    // Validate all fields
    const nameValidation = validateName(name)
    if (!nameValidation.valid) {
      setError(nameValidation.error || "Invalid name")
      return
    }

    if (contactType === "email") {
      const emailValidation = validateEmail(email)
      if (!emailValidation.valid) {
        setError(emailValidation.error || "Invalid email")
        return
      }
    } else {
      const phoneValidation = validatePhone(phone)
      if (!phoneValidation.valid) {
        setError(phoneValidation.error || "Invalid phone number")
        return
      }
    }

    const passwordValidation = validatePassword(password)
    if (!passwordValidation.valid) {
      setError(passwordValidation.error || "Invalid password")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    // Send OTP
    await handleSendOtp()
  }

  // Check if form is valid
  const isDetailsFormValid = () => {
    const hasValidName = name.trim().length >= 2 && !nameError
    const hasValidPassword = password.length >= 6 && !passwordError
    const passwordsMatch = password === confirmPassword

    if (contactType === "email") {
      return hasValidName && email && !emailError && hasValidPassword && passwordsMatch
    } else {
      return hasValidName && phone && !phoneError && hasValidPassword && passwordsMatch
    }
  }

  const contact = contactType === "email" ? email : phone

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <div className="p-8">
            {/* Step indicator */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "details" ? "bg-primary text-primary-foreground" : "bg-primary/20 text-primary"
                }`}
              >
                1
              </div>
              <div className={`w-12 h-1 rounded ${step !== "details" ? "bg-primary" : "bg-muted"}`} />
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "verify"
                    ? "bg-primary text-primary-foreground"
                    : step === "complete"
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                2
              </div>
              <div className={`w-12 h-1 rounded ${step === "complete" ? "bg-primary" : "bg-muted"}`} />
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "complete" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                3
              </div>
            </div>

            {/* Step 1: Details */}
            {step === "details" && (
              <>
                <h1 className="text-2xl font-bold text-foreground mb-2">Create Account</h1>
                <p className="text-muted-foreground mb-6">Join Grocify and start shopping</p>

                {error && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                {setupRequired && (
                  <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm font-medium text-amber-800 mb-2">Configuration Required</p>
                    <p className="text-sm text-amber-700 mb-3">{setupRequired.message}</p>
                    {setupRequired.type === "email" && (
                      <div className="text-xs text-amber-600 space-y-1">
                        <p className="font-medium">To enable email OTP:</p>
                        <p>1. Go to resend.com and create an account</p>
                        <p>2. Verify your domain at resend.com/domains</p>
                        <p>3. Add RESEND_API_KEY to environment variables</p>
                        <p>4. Set EMAIL_PROVIDER=resend</p>
                      </div>
                    )}
                    {setupRequired.type === "sms" && (
                      <div className="text-xs text-amber-600 space-y-1">
                        <p className="font-medium">To enable SMS OTP:</p>
                        <p>1. Go to twilio.com and create an account</p>
                        <p>2. Get your Account SID and Auth Token</p>
                        <p>3. Purchase a phone number</p>
                        <p>4. Add these environment variables:</p>
                        <p className="font-mono">TWILIO_ACCOUNT_SID</p>
                        <p className="font-mono">TWILIO_AUTH_TOKEN</p>
                        <p className="font-mono">TWILIO_PHONE_NUMBER</p>
                      </div>
                    )}
                  </div>
                )}

                <form onSubmit={handleDetailsSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={handleNameChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-2 rounded-lg border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                        nameError ? "border-destructive" : "border-border"
                      }`}
                      required
                    />
                    {nameError && <p className="text-xs text-destructive mt-1">{nameError}</p>}
                  </div>

                  {/* Contact type toggle */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Verify using</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setContactType("email")
                          setSetupRequired(null)
                        }}
                        className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                          contactType === "email"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-foreground border-border hover:bg-muted"
                        }`}
                      >
                        Email
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setContactType("phone")
                          setSetupRequired(null)
                        }}
                        className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                          contactType === "phone"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-foreground border-border hover:bg-muted"
                        }`}
                      >
                        Phone
                      </button>
                    </div>
                  </div>

                  {/* Email or Phone */}
                  {contactType === "email" ? (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="you@gmail.com"
                        className={`w-full px-4 py-2 rounded-lg border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                          emailError ? "border-destructive" : "border-border"
                        }`}
                        required
                      />
                      {emailError && <p className="text-xs text-destructive mt-1">{emailError}</p>}
                      {!emailError && email && <p className="text-xs text-green-600 mt-1">Valid email address</p>}
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={handlePhoneChange}
                        placeholder="9876543210"
                        className={`w-full px-4 py-2 rounded-lg border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                          phoneError ? "border-destructive" : "border-border"
                        }`}
                        required
                      />
                      {phoneError && <p className="text-xs text-destructive mt-1">{phoneError}</p>}
                      {!phoneError && phone && <p className="text-xs text-green-600 mt-1">Valid phone number</p>}
                    </div>
                  )}

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={handlePasswordChange}
                      placeholder="Min 6 characters"
                      className={`w-full px-4 py-2 rounded-lg border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                        passwordError ? "border-destructive" : "border-border"
                      }`}
                      required
                    />
                    {passwordError && <p className="text-xs text-destructive mt-1">{passwordError}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className={`w-full px-4 py-2 rounded-lg border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                        confirmPassword && password !== confirmPassword ? "border-destructive" : "border-border"
                      }`}
                      required
                    />
                    {confirmPassword && password !== confirmPassword && (
                      <p className="text-xs text-destructive mt-1">Passwords do not match</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={sendingOtp || !isDetailsFormValid()}
                  >
                    {sendingOtp ? "Sending OTP..." : "Continue"}
                  </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-6">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary hover:underline font-medium">
                    Sign in
                  </Link>
                </p>
              </>
            )}

            {/* Step 2: Verify OTP */}
            {step === "verify" && (
              <>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  Verify {contactType === "email" ? "Email" : "Phone"}
                </h1>
                <p className="text-muted-foreground mb-6">
                  We sent a 6-digit code to <strong>{contact}</strong>
                </p>

                {error && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    {contactType === "email"
                      ? "Please check your email inbox (and spam folder) for the verification code."
                      : "Please check your phone for the SMS with the verification code."}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Enter OTP</label>
                    <input
                      type="text"
                      value={otp}
                      onChange={handleOtpChange}
                      placeholder="Enter 6-digit code"
                      maxLength={6}
                      className={`w-full px-4 py-3 rounded-lg border bg-input text-foreground text-center text-2xl font-mono tracking-widest placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                        otpError ? "border-destructive" : "border-border"
                      }`}
                    />
                    {otpError && <p className="text-xs text-destructive mt-1 text-center">{otpError}</p>}
                  </div>

                  <Button
                    onClick={handleVerifyOtp}
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={verifyingOtp || loading || otp.length !== 6}
                  >
                    {verifyingOtp || loading ? "Verifying..." : "Verify & Create Account"}
                  </Button>

                  <div className="text-center">
                    {resendTimer > 0 ? (
                      <p className="text-sm text-muted-foreground">
                        Resend code in <span className="font-medium">{resendTimer}s</span>
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={sendingOtp}
                        className="text-sm text-primary hover:underline font-medium"
                      >
                        {sendingOtp ? "Sending..." : "Resend Code"}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep("details")
                      setOtp("")
                      setOtpError("")
                    }}
                    className="w-full text-sm text-muted-foreground hover:text-foreground"
                  >
                    Back to details
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Complete */}
            {step === "complete" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-3xl text-green-600">✓</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Account Created!</h1>
                <p className="text-muted-foreground mb-4">Your account has been successfully verified and created.</p>
                <p className="text-sm text-muted-foreground">Redirecting to products page...</p>
              </div>
            )}
          </div>
        </Card>
      </div>
      <Footer />
    </main>
  )
}
