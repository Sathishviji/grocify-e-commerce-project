import { NextResponse } from "next/server"
import { verifyOTP } from "@/lib/otp"

export async function POST(request: Request) {
  try {
    const { contact, type, code } = await request.json()

    // Validate input
    if (!contact || !type || !code) {
      return NextResponse.json({ error: "Contact, type, and code are required" }, { status: 400 })
    }

    if (type !== "email" && type !== "phone") {
      return NextResponse.json({ error: "Invalid type. Must be 'email' or 'phone'" }, { status: 400 })
    }

    // Verify OTP
    const result = verifyOTP(contact, type, code)

    if (!result.valid) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: "Verification successful",
      verified: true,
    })
  } catch (error) {
    console.error("[Verify OTP] Error:", error)
    return NextResponse.json({ error: "Failed to verify code" }, { status: 500 })
  }
}
