import { NextResponse } from "next/server"
import { storeOTP, hasValidOTP, getOTPRemainingTime } from "@/lib/otp"
import { sendEmail, isEmailConfigured } from "@/lib/email-service"
import { sendOTPviaSMS, isSMSConfigured, getSMSProvider } from "@/lib/sms-service"
import { getOTPEmailTemplate, getOTPTextTemplate } from "@/lib/otp-templates"
import { validateEmail, validatePhone } from "@/lib/validation"

export async function POST(request: Request) {
  try {
    const { contact, type, name } = await request.json()

    // Validate input
    if (!contact || !type) {
      return NextResponse.json({ error: "Contact and type are required" }, { status: 400 })
    }

    if (type !== "email" && type !== "phone") {
      return NextResponse.json({ error: "Invalid type. Must be 'email' or 'phone'" }, { status: 400 })
    }

    // Validate contact based on type
    if (type === "email") {
      const emailValidation = validateEmail(contact)
      if (!emailValidation.valid) {
        return NextResponse.json({ error: emailValidation.error }, { status: 400 })
      }
    } else if (type === "phone") {
      const phoneValidation = validatePhone(contact)
      if (!phoneValidation.valid) {
        return NextResponse.json({ error: phoneValidation.error }, { status: 400 })
      }
    }

    // Check if OTP already exists and not expired (prevent spam)
    if (hasValidOTP(contact, type)) {
      const remainingTime = getOTPRemainingTime(contact, type)
      return NextResponse.json(
        {
          error: `Please wait ${remainingTime} seconds before requesting a new code`,
          remainingTime,
        },
        { status: 429 },
      )
    }

    // Generate and store OTP
    const otp = storeOTP(contact, type, 5) // 5 minutes expiry

    let sent = false
    let errorMessage = ""

    // Send OTP based on type
    if (type === "email") {
      // Check if email service is configured
      if (!isEmailConfigured()) {
        return NextResponse.json(
          {
            success: false,
            error: "Email service not configured. Add EMAIL_PROVIDER and API keys.",
            setupRequired: true,
            setupType: "email",
            setupInstructions: {
              title: "Email Setup (FREE - Choose One)",
              options: [
                {
                  name: "SendGrid (Recommended)",
                  steps: [
                    "1. Go to sendgrid.com and create free account",
                    "2. Get API key from Settings > API Keys",
                    "3. Add to Vercel environment variables:",
                  ],
                  variables: [
                    "EMAIL_PROVIDER=sendgrid",
                    "SENDGRID_API_KEY=your-api-key",
                    "FROM_EMAIL=your-email@domain.com",
                  ],
                },
                {
                  name: "Resend",
                  steps: [
                    "1. Go to resend.com and create free account",
                    "2. Verify your domain at resend.com/domains",
                    "3. Get API key from dashboard",
                    "4. Add to Vercel environment variables:",
                  ],
                  variables: [
                    "EMAIL_PROVIDER=resend",
                    "RESEND_API_KEY=your-api-key",
                    "FROM_EMAIL=noreply@your-domain.com",
                  ],
                },
              ],
            },
          },
          { status: 503 },
        )
      }

      const emailResult = await sendEmail({
        to: contact,
        subject: "Your Grocify Verification Code",
        html: getOTPEmailTemplate(otp, name),
        text: getOTPTextTemplate(otp, name),
      })

      sent = emailResult.success
      if (!sent) {
        errorMessage = emailResult.error || "Failed to send email"
      }
    } else if (type === "phone") {
      // Check if SMS service is configured
      if (!isSMSConfigured()) {
        return NextResponse.json(
          {
            success: false,
            error: "SMS service not configured.",
            setupRequired: true,
            setupType: "sms",
            setupInstructions: {
              title: "SMS Setup (FREE Options)",
              options: [
                {
                  name: "Fast2SMS (FREE - Indian Numbers)",
                  steps: [
                    "1. Go to fast2sms.com and create free account",
                    "2. Get API key from your dashboard",
                    "3. Add to Vercel environment variables:",
                  ],
                  variables: ["SMS_PROVIDER=fast2sms", "FAST2SMS_API_KEY=your-api-key"],
                },
                {
                  name: "Textbelt (1 FREE SMS/day)",
                  steps: ["1. No signup required for free tier", "2. Add to Vercel environment variables:"],
                  variables: ["SMS_PROVIDER=textbelt"],
                },
              ],
            },
          },
          { status: 503 },
        )
      }

      const smsResult = await sendOTPviaSMS(contact, otp, name)
      sent = smsResult.success
      if (!sent) {
        errorMessage = smsResult.error || "Failed to send SMS"
      }
    }

    // Return response
    if (sent) {
      return NextResponse.json({
        success: true,
        message: type === "email" ? `Verification code sent to ${contact}` : `Verification code sent to your phone`,
        provider: type === "phone" ? getSMSProvider() : undefined,
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          error: errorMessage,
          deliveryFailed: true,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("[Send OTP] Error:", error)
    return NextResponse.json({ error: "Failed to send verification code. Please try again." }, { status: 500 })
  }
}
