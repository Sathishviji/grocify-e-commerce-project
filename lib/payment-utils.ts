// Payment utility functions
export function validateCardNumber(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s/g, "")
  return /^\d{13,19}$/.test(cleaned)
}

export function validateCardExpiry(expiry: string): boolean {
  const [month, year] = expiry.split("/")
  if (!month || !year) return false

  const currentDate = new Date()
  const currentYear = currentDate.getFullYear() % 100
  const currentMonth = currentDate.getMonth() + 1

  const expiryYear = Number.parseInt(year)
  const expiryMonth = Number.parseInt(month)

  if (expiryYear < currentYear) return false
  if (expiryYear === currentYear && expiryMonth < currentMonth) return false

  return expiryMonth >= 1 && expiryMonth <= 12
}

export function validateCVC(cvc: string): boolean {
  return /^\d{3,4}$/.test(cvc)
}

export function formatCardNumber(cardNumber: string): string {
  return cardNumber
    .replace(/\s/g, "")
    .replace(/(\d{4})/g, "$1 ")
    .trim()
}
