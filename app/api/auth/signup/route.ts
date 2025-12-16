import { NextResponse } from "next/server"
import { validateEmail, validatePassword, validateName, validatePhone } from "@/lib/validation"

export async function POST(request: Request) {
  try {
    const { email, password, name, phone, verified } = await request.json()

    if (!verified) {
      return NextResponse.json({ error: "Please verify your email or phone first" }, { status: 400 })
    }

    const nameValidation = validateName(name)
    if (!nameValidation.valid) {
      return NextResponse.json({ error: nameValidation.error }, { status: 400 })
    }

    // Validate email if provided
    if (email) {
      const emailValidation = validateEmail(email)
      if (!emailValidation.valid) {
        return NextResponse.json({ error: emailValidation.error }, { status: 400 })
      }
    }

    // Validate phone if provided
    if (phone) {
      const phoneValidation = validatePhone(phone)
      if (!phoneValidation.valid) {
        return NextResponse.json({ error: phoneValidation.error }, { status: 400 })
      }
    }

    // At least one contact method required
    if (!email && !phone) {
      return NextResponse.json({ error: "Email or phone number is required" }, { status: 400 })
    }

    const passwordValidation = validatePassword(password)
    if (!passwordValidation.valid) {
      return NextResponse.json({ error: passwordValidation.error }, { status: 400 })
    }

    // Normalize email
    const normalizedEmail = email ? email.trim().toLowerCase() : null
    const normalizedPhone = phone ? phone.trim() : null

    // In production, save to database with hashed password
    const token = Buffer.from(`${normalizedEmail || normalizedPhone}:${Date.now()}`).toString("base64")

    return NextResponse.json({
      success: true,
      token,
      user: {
        email: normalizedEmail,
        phone: normalizedPhone,
        name: name.trim(),
        id: "1",
        verified: true,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Signup failed" }, { status: 500 })
  }
}
