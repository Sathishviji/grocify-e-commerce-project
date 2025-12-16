// Email configuration and constants
export const EMAIL_CONFIG = {
  // Owner/Admin email where order confirmations will be sent
  OWNER_EMAIL: process.env.OWNER_EMAIL || "admin@grocify.com",

  // Email service provider (resend, sendgrid, nodemailer)
  PROVIDER: process.env.EMAIL_PROVIDER || "resend",

  // Resend API Key (if using Resend)
  RESEND_API_KEY: process.env.RESEND_API_KEY,

  // SendGrid API Key (if using SendGrid)
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,

  // Email from address
  FROM_EMAIL: process.env.FROM_EMAIL || "noreply@grocify.com",
  FROM_NAME: "Grocify",

  // SMTP Configuration (if using Nodemailer)
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: Number.parseInt(process.env.SMTP_PORT || "587"),
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASSWORD: process.env.SMTP_PASSWORD,
}

export type EmailProvider = "resend" | "sendgrid" | "nodemailer"
