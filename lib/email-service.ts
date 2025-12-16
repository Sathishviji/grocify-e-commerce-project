import { EMAIL_CONFIG } from "./email-config"

interface EmailPayload {
  to: string
  subject: string
  html: string
  text?: string
}

interface SendEmailResponse {
  success: boolean
  messageId?: string
  error?: string
}

/**
 * Check if email service is properly configured
 */
export function isEmailConfigured(): boolean {
  const provider = EMAIL_CONFIG.PROVIDER

  switch (provider) {
    case "resend":
      return !!EMAIL_CONFIG.RESEND_API_KEY
    case "sendgrid":
      return !!EMAIL_CONFIG.SENDGRID_API_KEY
    case "nodemailer":
      return !!(EMAIL_CONFIG.SMTP_HOST && EMAIL_CONFIG.SMTP_USER && EMAIL_CONFIG.SMTP_PASSWORD)
    default:
      return false
  }
}

/**
 * Send email using configured provider
 */
export async function sendEmail(payload: EmailPayload): Promise<SendEmailResponse> {
  if (!isEmailConfigured()) {
    return {
      success: false,
      error: "Email service is not configured. Please add the required environment variables.",
    }
  }

  try {
    const provider = EMAIL_CONFIG.PROVIDER as "resend" | "sendgrid" | "nodemailer"

    switch (provider) {
      case "resend":
        return await sendViaResend(payload)
      case "sendgrid":
        return await sendViaSendGrid(payload)
      case "nodemailer":
        return await sendViaNodemailer(payload)
      default:
        return {
          success: false,
          error: `Unknown email provider: ${provider}`,
        }
    }
  } catch (error) {
    console.error("[Email Service] Error sending email:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

/**
 * Send email via Resend
 * Note: Resend requires domain verification for sending to external recipients
 * In testing mode, you can only send to your verified email address
 */
async function sendViaResend(payload: EmailPayload): Promise<SendEmailResponse> {
  try {
    // For testing, Resend only allows sending to your account email
    // For production, verify your domain at resend.com/domains
    const fromEmail = EMAIL_CONFIG.FROM_EMAIL || "onboarding@resend.dev"

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${EMAIL_CONFIG.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `${EMAIL_CONFIG.FROM_NAME} <${fromEmail}>`,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error("[Resend] API Error:", data)
      throw new Error(data.message || "Failed to send email via Resend")
    }

    return {
      success: true,
      messageId: data.id,
    }
  } catch (error) {
    console.error("[Resend] Error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send via Resend",
    }
  }
}

/**
 * Send email via SendGrid
 */
async function sendViaSendGrid(payload: EmailPayload): Promise<SendEmailResponse> {
  try {
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${EMAIL_CONFIG.SENDGRID_API_KEY}`,
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: payload.to }],
          },
        ],
        from: {
          email: EMAIL_CONFIG.FROM_EMAIL,
          name: EMAIL_CONFIG.FROM_NAME,
        },
        subject: payload.subject,
        content: [
          {
            type: "text/html",
            value: payload.html,
          },
          ...(payload.text
            ? [
                {
                  type: "text/plain",
                  value: payload.text,
                },
              ]
            : []),
        ],
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error("[SendGrid] API Error:", errorData)
      throw new Error(errorData.errors?.[0]?.message || `SendGrid error: ${response.statusText}`)
    }

    return {
      success: true,
      messageId: response.headers.get("x-message-id") || "sent",
    }
  } catch (error) {
    console.error("[SendGrid] Error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send via SendGrid",
    }
  }
}

/**
 * Send email via Nodemailer (SMTP)
 * Works with Gmail, Outlook, custom SMTP servers
 */
async function sendViaNodemailer(payload: EmailPayload): Promise<SendEmailResponse> {
  try {
    // For serverless, we use a direct SMTP approach via fetch to an SMTP relay
    // Note: True Nodemailer requires a Node.js runtime, not edge
    console.warn("[Nodemailer] SMTP is not fully supported in serverless. Consider using SendGrid or Resend.")

    return {
      success: false,
      error:
        "SMTP/Nodemailer is not supported in serverless environments. Please use 'resend' or 'sendgrid' as your EMAIL_PROVIDER.",
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send via Nodemailer",
    }
  }
}
