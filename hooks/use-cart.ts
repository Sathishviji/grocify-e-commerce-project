"use client"

import { useState, useEffect, useCallback } from "react"

interface CartItem {
  productId: number
  name: string
  price: number
  quantity: number
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") {
      setLoading(false)
      return
    }

    const savedCart = localStorage.getItem("grocify_cart")
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart)
        setItems(parsed)
        setCount(parsed.reduce((acc: number, item: CartItem) => acc + item.quantity, 0))
      } catch (error) {
        console.error("Error parsing cart:", error)
        localStorage.removeItem("grocify_cart")
      }
    }
    setLoading(false)
  }, [])

  // Save cart to localStorage whenever it changes
  const saveCart = useCallback((newItems: CartItem[]) => {
    if (typeof window === "undefined") return

    localStorage.setItem("grocify_cart", JSON.stringify(newItems))
    setItems(newItems)
    setCount(newItems.reduce((acc, item) => acc + item.quantity, 0))
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: newItems }))
  }, [])

  // Listen for cart updates from other components
  useEffect(() => {
    if (typeof window === "undefined") return

    const handleCartUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<CartItem[]>
      setItems(customEvent.detail)
      setCount(customEvent.detail.reduce((acc, item) => acc + item.quantity, 0))
    }

    window.addEventListener("cart-updated", handleCartUpdate)
    return () => window.removeEventListener("cart-updated", handleCartUpdate)
  }, [])

  const addItem = useCallback(
    (product: { id: number; name: string; price: number }, quantity = 1) => {
      if (typeof window === "undefined") return

      const savedCart = localStorage.getItem("grocify_cart")
      const currentItems: CartItem[] = savedCart ? JSON.parse(savedCart) : []

      const existingIndex = currentItems.findIndex((item) => item.productId === product.id)

      let newItems: CartItem[]
      if (existingIndex >= 0) {
        newItems = currentItems.map((item, index) =>
          index === existingIndex ? { ...item, quantity: item.quantity + quantity } : item,
        )
      } else {
        newItems = [
          ...currentItems,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity,
          },
        ]
      }

      saveCart(newItems)
    },
    [saveCart],
  )

  const removeItem = useCallback(
    (productId: number) => {
      if (typeof window === "undefined") return

      const savedCart = localStorage.getItem("grocify_cart")
      const currentItems: CartItem[] = savedCart ? JSON.parse(savedCart) : []
      const newItems = currentItems.filter((item) => item.productId !== productId)
      saveCart(newItems)
    },
    [saveCart],
  )

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (typeof window === "undefined") return

      const savedCart = localStorage.getItem("grocify_cart")
      const currentItems: CartItem[] = savedCart ? JSON.parse(savedCart) : []

      if (quantity <= 0) {
        const newItems = currentItems.filter((item) => item.productId !== productId)
        saveCart(newItems)
      } else {
        const newItems = currentItems.map((item) => (item.productId === productId ? { ...item, quantity } : item))
        saveCart(newItems)
      }
    },
    [saveCart],
  )

  const clearCart = useCallback(() => {
    if (typeof window === "undefined") return

    localStorage.removeItem("grocify_cart")
    setItems([])
    setCount(0)
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: [] }))
  }, [])

  const getTotal = useCallback(() => {
    return items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  }, [items])

  return {
    items,
    count,
    loading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
  }
}
