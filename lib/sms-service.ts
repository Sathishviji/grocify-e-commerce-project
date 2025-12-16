// SMS Service for sending OTP
// Supports multiple FREE providers:
// 1. Fast2SMS - Free for Indian numbers (https://fast2sms.com)
// 2. Textbelt - 1 free SMS/day (https://textbelt.com)
// 3. Twilio - Paid (fallback)

interface SMSPayload {
  to: string
  message: string
}

interface SendSMSResponse {
  success: boolean
  messageId?: string
  error?: string
}

// Configuration for different SMS providers
const SMS_CONFIG = {
  // Fast2SMS - FREE for Indian numbers
  FAST2SMS_API_KEY: process.env.FAST2SMS_API_KEY || "",

  // Textbelt - 1 FREE SMS per day
  TEXTBELT_KEY: process.env.TEXTBELT_KEY || "textbelt", // "textbelt" = free tier

  // Twilio - Paid
  TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || "",
  TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || "",
  TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || "",

  // Provider selection
  SMS_PROVIDER: process.env.SMS_PROVIDER || "fast2sms", // "fast2sms" | "textbelt" | "twilio"
}

/**
 * Check if SMS service is configured
 */
export function isSMSConfigured(): boolean {
  const provider = SMS_CONFIG.SMS_PROVIDER

  switch (provider) {
    case "fast2sms":
      return !!SMS_CONFIG.FAST2SMS_API_KEY
    case "textbelt":
      return true // Textbelt has free tier with key "textbelt"
    case "twilio":
      return !!(SMS_CONFIG.TWILIO_ACCOUNT_SID && SMS_CONFIG.TWILIO_AUTH_TOKEN && SMS_CONFIG.TWILIO_PHONE_NUMBER)
    default:
      return false
  }
}

/**
 * Get SMS provider name
 */
export function getSMSProvider(): string {
  return SMS_CONFIG.SMS_PROVIDER
}

/**
 * Send SMS via Fast2SMS (FREE for Indian numbers)
 * Sign up at: https://www.fast2sms.com
 */
async function sendViaFast2SMS(payload: SMSPayload): Promise<SendSMSResponse> {
  if (!SMS_CONFIG.FAST2SMS_API_KEY) {
    return {
      success: false,
      error: "Fast2SMS API key not configured. Get free API key at https://fast2sms.com",
    }
  }

  try {
    // Extract 10 digit number (remove country code)
    const phone = payload.to.replace(/\D/g, "").slice(-10)

    const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: SMS_CONFIG.FAST2SMS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        route: "otp",
        variables_values: payload.message.match(/\d{6}/)?.[0] || payload.message, // Extract OTP
        numbers: phone,
      }),
    })

    const data = await response.json()

    if (data.return === true) {
      return {
        success: true,
        messageId: data.request_id,
      }
    } else {
      throw new Error(data.message || "Failed to send SMS")
    }
  } catch (error) {
    console.error("[Fast2SMS] Error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send SMS via Fast2SMS",
    }
  }
}

/**
 * Send SMS via Textbelt (1 FREE SMS per day)
 * No signup required for free tier
 * https://textbelt.com
 */
async function sendViaTextbelt(payload: SMSPayload): Promise<SendSMSResponse> {
  try {
    const response = await fetch("https://textbelt.com/text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone: payload.to,
        message: payload.message,
        key: SMS_CONFIG.TEXTBELT_KEY, // "textbelt" for free tier (1 SMS/day)
      }),
    })

    const data = await response.json()

    if (data.success) {
      return {
        success: true,
        messageId: data.textId,
      }
    } else {
      throw new Error(data.error || "Failed to send SMS")
    }
  } catch (error) {
    console.error("[Textbelt] Error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send SMS via Textbelt",
    }
  }
}

/**
 * Send SMS via Twilio (Paid)
 */
async function sendViaTwilio(payload: SMSPayload): Promise<SendSMSResponse> {
  if (!SMS_CONFIG.TWILIO_ACCOUNT_SID || !SMS_CONFIG.TWILIO_AUTH_TOKEN || !SMS_CONFIG.TWILIO_PHONE_NUMBER) {
    return {
      success: false,
      error: "Twilio not configured. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER",
    }
  }

  try {
    const formattedPhone = formatPhoneNumber(payload.to)

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${SMS_CONFIG.TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${Buffer.from(`${SMS_CONFIG.TWILIO_ACCOUNT_SID}:${SMS_CONFIG.TWILIO_AUTH_TOKEN}`).toString("base64")}`,
        },
        body: new URLSearchParams({
          To: formattedPhone,
          From: SMS_CONFIG.TWILIO_PHONE_NUMBER,
          Body: payload.message,
        }),
      },
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Failed to send SMS via Twilio")
    }

    return {
      success: true,
      messageId: data.sid,
    }
  } catch (error) {
    console.error("[Twilio] Error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send SMS via Twilio",
    }
  }
}

/**
 * Send SMS using configured provider
 */
export async function sendSMS(payload: SMSPayload): Promise<SendSMSResponse> {
  const provider = SMS_CONFIG.SMS_PROVIDER

  switch (provider) {
    case "fast2sms":
      return await sendViaFast2SMS(payload)
    case "textbelt":
      return await sendViaTextbelt(payload)
    case "twilio":
      return await sendViaTwilio(payload)
    default:
      return {
        success: false,
        error: `Unknown SMS provider: ${provider}. Use 'fast2sms', 'textbelt', or 'twilio'`,
      }
  }
}

/**
 * Format phone number to E.164 format
 */
function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "")

  if (!phone.startsWith("+")) {
    if (digits.length === 10) {
      return `+91${digits}` // Default to India
    }
    return `+${digits}`
  }

  return phone
}

/**
 * Send OTP via SMS
 */
export async function sendOTPviaSMS(phone: string, otp: string, name?: string): Promise<SendSMSResponse> {
  const message = `Hi${name ? ` ${name}` : ""}, your Grocify verification code is: ${otp}. This code expires in 5 minutes. Do not share this code.`

  return sendSMS({
    to: phone,
    message,
  })
}
