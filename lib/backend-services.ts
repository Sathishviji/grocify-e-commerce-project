/**
 * Backend Services - Core business logic and utilities
 */

// Product Service
export const productService = {
  /**
   * Filter products by category
   */
  filterByCategory: (products: any[], category: string) => {
    if (!category || category === "all") return products
    return products.filter((p) => p.category === category)
  },

  /**
   * Search products by name or description
   */
  search: (products: any[], query: string) => {
    if (!query) return products
    const lowerQuery = query.toLowerCase()
    return products.filter(
      (p) => p.name.toLowerCase().includes(lowerQuery) || p.description?.toLowerCase().includes(lowerQuery),
    )
  },

  /**
   * Filter products by price range
   */
  filterByPrice: (products: any[], minPrice: number, maxPrice: number) => {
    return products.filter((p) => p.price >= minPrice && p.price <= maxPrice)
  },

  /**
   * Get product by ID
   */
  getById: (products: any[], id: string) => {
    return products.find((p) => p.id === id)
  },
}

// Cart Service
export const cartService = {
  /**
   * Add item to cart
   */
  addItem: (cart: any[], item: any) => {
    const existingItem = cart.find((i) => i.id === item.id)
    if (existingItem) {
      existingItem.quantity += item.quantity || 1
      return cart
    }
    return [...cart, { ...item, quantity: item.quantity || 1 }]
  },

  /**
   * Remove item from cart
   */
  removeItem: (cart: any[], itemId: string) => {
    return cart.filter((i) => i.id !== itemId)
  },

  /**
   * Update item quantity
   */
  updateQuantity: (cart: any[], itemId: string, quantity: number) => {
    return cart.map((i) => (i.id === itemId ? { ...i, quantity: Math.max(1, quantity) } : i))
  },

  /**
   * Calculate cart totals
   */
  calculateTotals: (cart: any[]) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.1 // 10% tax
    const delivery = subtotal > 50 ? 0 : 5 // Free delivery over $50
    const total = subtotal + tax + delivery

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      delivery,
      total: Math.round(total * 100) / 100,
    }
  },

  /**
   * Clear cart
   */
  clear: () => [],
}

// Order Service
export const orderService = {
  /**
   * Validate order data
   */
  validate: (orderData: any) => {
    const errors: string[] = []

    if (!orderData.firstName?.trim()) errors.push("First name is required")
    if (!orderData.lastName?.trim()) errors.push("Last name is required")
    if (!orderData.email?.trim()) errors.push("Email is required")
    if (!orderData.phone?.trim()) errors.push("Phone is required")
    if (!orderData.address?.trim()) errors.push("Address is required")
    if (!orderData.city?.trim()) errors.push("City is required")
    if (!orderData.zipCode?.trim()) errors.push("Zip code is required")
    if (!orderData.items || orderData.items.length === 0) errors.push("Cart is empty")

    return {
      valid: errors.length === 0,
      errors,
    }
  },

  /**
   * Format order for storage
   */
  format: (orderData: any) => {
    return {
      id: `ORD-${Date.now()}`,
      firstName: orderData.firstName,
      lastName: orderData.lastName,
      email: orderData.email,
      phone: orderData.phone,
      address: orderData.address,
      city: orderData.city,
      zipCode: orderData.zipCode,
      items: orderData.items,
      subtotal: orderData.subtotal,
      tax: orderData.tax,
      delivery: orderData.delivery,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  },

  /**
   * Calculate order summary
   */
  calculateSummary: (items: any[]) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.1
    const delivery = subtotal > 50 ? 0 : 5
    const total = subtotal + tax + delivery

    return {
      itemCount: items.length,
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      delivery,
      total: Math.round(total * 100) / 100,
    }
  },
}

// User Service
export const userService = {
  /**
   * Validate email format
   */
  isValidEmail: (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  /**
   * Validate password strength
   */
  isStrongPassword: (password: string) => {
    return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)
  },

  /**
   * Hash password (placeholder - use bcrypt in production)
   */
  hashPassword: (password: string) => {
    // In production, use bcrypt or similar
    return Buffer.from(password).toString("base64")
  },

  /**
   * Verify password (placeholder - use bcrypt in production)
   */
  verifyPassword: (password: string, hash: string) => {
    // In production, use bcrypt or similar
    return Buffer.from(password).toString("base64") === hash
  },
}

// Analytics Service
export const analyticsService = {
  /**
   * Calculate total revenue
   */
  calculateRevenue: (orders: any[]) => {
    return orders.reduce((sum, order) => sum + (order.total || 0), 0)
  },

  /**
   * Count total orders
   */
  countOrders: (orders: any[]) => {
    return orders.length
  },

  /**
   * Get average order value
   */
  getAverageOrderValue: (orders: any[]) => {
    if (orders.length === 0) return 0
    return Math.round((analyticsService.calculateRevenue(orders) / orders.length) * 100) / 100
  },

  /**
   * Get top selling products
   */
  getTopProducts: (orders: any[], limit = 5) => {
    const productMap = new Map()

    orders.forEach((order) => {
      order.items?.forEach((item: any) => {
        const current = productMap.get(item.id) || { ...item, totalQuantity: 0, totalRevenue: 0 }
        current.totalQuantity += item.quantity
        current.totalRevenue += item.price * item.quantity
        productMap.set(item.id, current)
      })
    })

    return Array.from(productMap.values())
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, limit)
  },

  /**
   * Get orders by date range
   */
  getOrdersByDateRange: (orders: any[], startDate: Date, endDate: Date) => {
    return orders.filter((order) => {
      const orderDate = new Date(order.createdAt)
      return orderDate >= startDate && orderDate <= endDate
    })
  },
}

// Validation Service
export const validationService = {
  /**
   * Validate phone number
   */
  isValidPhone: (phone: string) => {
    const phoneRegex = /^[\d\s\-+$$$$]+$/
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10
  },

  /**
   * Validate zip code
   */
  isValidZipCode: (zipCode: string) => {
    const zipRegex = /^\d{5}(-\d{4})?$/
    return zipRegex.test(zipCode)
  },

  /**
   * Sanitize input
   */
  sanitize: (input: string) => {
    return input.trim().replace(/[<>]/g, "")
  },

  /**
   * Validate required fields
   */
  validateRequired: (data: any, fields: string[]) => {
    const missing: string[] = []
    fields.forEach((field) => {
      if (!data[field] || (typeof data[field] === "string" && !data[field].trim())) {
        missing.push(field)
      }
    })
    return {
      valid: missing.length === 0,
      missing,
    }
  },
}
