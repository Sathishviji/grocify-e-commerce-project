// OTP (One-Time Password) utility for verification

interface OTPData {
  code: string
  expiresAt: number
  contact: string
  type: "email" | "phone"
}

// In-memory store for OTPs (use Redis/database in production)
const otpStore = new Map<string, OTPData>()

/**
 * Generate a 6-digit OTP code
 */
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * Store OTP for verification
 * @param contact - Email or phone number
 * @param type - Type of contact (email or phone)
 * @param expiryMinutes - OTP expiry time in minutes (default 5)
 */
export function storeOTP(contact: string, type: "email" | "phone", expiryMinutes = 5): string {
  const code = generateOTP()
  const key = `${type}:${contact.toLowerCase()}`

  otpStore.set(key, {
    code,
    expiresAt: Date.now() + expiryMinutes * 60 * 1000,
    contact: contact.toLowerCase(),
    type,
  })

  return code
}

/**
 * Verify OTP code
 * @param contact - Email or phone number
 * @param type - Type of contact (email or phone)
 * @param code - OTP code to verify
 */
export function verifyOTP(contact: string, type: "email" | "phone", code: string): { valid: boolean; error?: string } {
  const key = `${type}:${contact.toLowerCase()}`
  const storedOTP = otpStore.get(key)

  if (!storedOTP) {
    return { valid: false, error: "No OTP found. Please request a new code." }
  }

  if (Date.now() > storedOTP.expiresAt) {
    otpStore.delete(key)
    return { valid: false, error: "OTP has expired. Please request a new code." }
  }

  if (storedOTP.code !== code) {
    return { valid: false, error: "Invalid OTP code. Please try again." }
  }

  // OTP verified successfully, remove it
  otpStore.delete(key)
  return { valid: true }
}

/**
 * Check if OTP exists and is valid (not expired)
 */
export function hasValidOTP(contact: string, type: "email" | "phone"): boolean {
  const key = `${type}:${contact.toLowerCase()}`
  const storedOTP = otpStore.get(key)

  if (!storedOTP) return false
  if (Date.now() > storedOTP.expiresAt) {
    otpStore.delete(key)
    return false
  }

  return true
}

/**
 * Get remaining time for OTP in seconds
 */
export function getOTPRemainingTime(contact: string, type: "email" | "phone"): number {
  const key = `${type}:${contact.toLowerCase()}`
  const storedOTP = otpStore.get(key)

  if (!storedOTP) return 0

  const remaining = Math.max(0, Math.floor((storedOTP.expiresAt - Date.now()) / 1000))
  return remaining
}
