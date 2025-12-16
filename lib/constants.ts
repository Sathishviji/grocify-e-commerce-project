/**
 * Application Constants
 */

export const PRODUCT_CATEGORIES = ["Vegetables", "Fruits", "Dairy", "Meat", "Bakery", "Beverages", "Snacks"]

export const TAX_RATE = 0.1 // 10%
export const FREE_DELIVERY_THRESHOLD = 50 // Free delivery over $50
export const DELIVERY_COST = 5

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
}

export const PAYMENT_METHODS = {
  CREDIT_CARD: "credit_card",
  DEBIT_CARD: "debit_card",
  PAYPAL: "paypal",
  BANK_TRANSFER: "bank_transfer",
}

export const API_ENDPOINTS = {
  PRODUCTS: "/api/products",
  CART: "/api/cart",
  ORDERS: "/api/orders",
  AUTH_LOGIN: "/api/auth/login",
  AUTH_SIGNUP: "/api/auth/signup",
  PAYMENT: "/api/payment",
}

export const ERROR_MESSAGES = {
  INVALID_EMAIL: "Please enter a valid email address",
  INVALID_PASSWORD: "Password must be at least 8 characters with uppercase and numbers",
  INVALID_PHONE: "Please enter a valid phone number",
  INVALID_ZIP: "Please enter a valid zip code",
  MISSING_FIELDS: "Please fill in all required fields",
  ORDER_FAILED: "Failed to create order. Please try again.",
  PAYMENT_FAILED: "Payment processing failed. Please try again.",
}

export const SUCCESS_MESSAGES = {
  ORDER_CREATED: "Order created successfully!",
  PAYMENT_SUCCESS: "Payment processed successfully!",
  ACCOUNT_CREATED: "Account created successfully!",
  LOGIN_SUCCESS: "Logged in successfully!",
}
