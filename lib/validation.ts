// Email validation utility

// List of common valid email domains
const VALID_EMAIL_DOMAINS = [
  // Popular email providers
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "protonmail.com",
  "proton.me",
  "zoho.com",
  "mail.com",
  "yandex.com",
  "gmx.com",
  "gmx.net",
  // India specific
  "rediffmail.com",
  // Business domains (common)
  "company.com",
  // Educational
  "edu",
  "ac.in",
  "edu.in",
]

// Check if email format is valid
export function isValidEmailFormat(email: string): boolean {
  // RFC 5322 compliant email regex
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

  if (!email || typeof email !== "string") return false
  if (email.length > 254) return false
  if (!emailRegex.test(email)) return false

  // Check for valid TLD (at least 2 characters)
  const parts = email.split("@")
  if (parts.length !== 2) return false

  const domain = parts[1]
  const domainParts = domain.split(".")
  const tld = domainParts[domainParts.length - 1]

  if (tld.length < 2) return false

  return true
}

// Check if email domain is from a known provider
export function isKnownEmailDomain(email: string): boolean {
  if (!email) return false

  const domain = email.split("@")[1]?.toLowerCase()
  if (!domain) return false

  // Check exact match
  if (VALID_EMAIL_DOMAINS.includes(domain)) return true

  // Check if TLD is educational
  if (domain.endsWith(".edu") || domain.endsWith(".ac.in") || domain.endsWith(".edu.in")) return true

  // Check common TLDs (allow most business domains)
  const commonTLDs = [".com", ".org", ".net", ".io", ".co", ".in", ".uk", ".us", ".ca", ".au", ".de", ".fr", ".jp"]
  for (const tld of commonTLDs) {
    if (domain.endsWith(tld)) return true
  }

  return false
}

// Main email validation function
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email || email.trim() === "") {
    return { valid: false, error: "Email is required" }
  }

  const trimmedEmail = email.trim().toLowerCase()

  // Check format
  if (!isValidEmailFormat(trimmedEmail)) {
    return { valid: false, error: "Please enter a valid email address" }
  }

  // Check domain
  if (!isKnownEmailDomain(trimmedEmail)) {
    return { valid: false, error: "Please use a valid email provider (e.g., gmail.com, yahoo.com, outlook.com)" }
  }

  // Check for common typos
  const domain = trimmedEmail.split("@")[1]
  const typoMap: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gnail.com": "gmail.com",
    "gmail.co": "gmail.com",
    "gmail.con": "gmail.com",
    "yaho.com": "yahoo.com",
    "yahooo.com": "yahoo.com",
    "yahoo.co": "yahoo.com",
    "outloo.com": "outlook.com",
    "outlok.com": "outlook.com",
    "hotmal.com": "hotmail.com",
    "hotmai.com": "hotmail.com",
  }

  if (typoMap[domain]) {
    return { valid: false, error: `Did you mean ${trimmedEmail.split("@")[0]}@${typoMap[domain]}?` }
  }

  return { valid: true }
}

// Password validation
export function validatePassword(password: string): { valid: boolean; error?: string } {
  if (!password) {
    return { valid: false, error: "Password is required" }
  }

  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters" }
  }

  if (password.length > 100) {
    return { valid: false, error: "Password is too long" }
  }

  return { valid: true }
}

// Name validation
export function validateName(name: string): { valid: boolean; error?: string } {
  if (!name || name.trim() === "") {
    return { valid: false, error: "Name is required" }
  }

  if (name.trim().length < 2) {
    return { valid: false, error: "Name must be at least 2 characters" }
  }

  if (name.trim().length > 100) {
    return { valid: false, error: "Name is too long" }
  }

  // Check for invalid characters
  const nameRegex = /^[a-zA-Z\s'-]+$/
  if (!nameRegex.test(name.trim())) {
    return { valid: false, error: "Name can only contain letters, spaces, hyphens, and apostrophes" }
  }

  return { valid: true }
}

// Phone validation
export function validatePhone(phone: string): { valid: boolean; error?: string } {
  if (!phone || phone.trim() === "") {
    return { valid: false, error: "Phone number is required" }
  }

  const cleanPhone = phone.replace(/[\s\-$$$$]/g, "")

  // Check if it's a valid phone number format
  // Supports: +91XXXXXXXXXX, 91XXXXXXXXXX, XXXXXXXXXX (10 digits)
  const phoneRegex = /^(\+?91)?[6-9]\d{9}$/

  if (!phoneRegex.test(cleanPhone)) {
    return { valid: false, error: "Please enter a valid 10-digit mobile number" }
  }

  return { valid: true }
}

// OTP validation
export function validateOTP(otp: string): { valid: boolean; error?: string } {
  if (!otp || otp.trim() === "") {
    return { valid: false, error: "OTP is required" }
  }

  const cleanOTP = otp.trim()

  if (cleanOTP.length !== 6) {
    return { valid: false, error: "OTP must be 6 digits" }
  }

  if (!/^\d{6}$/.test(cleanOTP)) {
    return { valid: false, error: "OTP must contain only numbers" }
  }

  return { valid: true }
}
