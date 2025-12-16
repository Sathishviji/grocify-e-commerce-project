"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

interface Product {
  id: number
  name: string
  price: number
  category: string
  description: string
  stock: number
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = async () => {
    try {
      // Add to local cart
      addItem({ id: product.id, name: product.name, price: product.price }, quantity)

      // Also sync with API (optional, for logged-in users)
      const token = localStorage.getItem("token")
      if (token) {
        await fetch("/api/cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: product.id,
            quantity,
          }),
        })
      }

      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    }
  }

  const getCategoryEmoji = (category: string) => {
    const emojis: Record<string, string> = {
      Fruits: "🍎",
      Vegetables: "🥕",
      Dairy: "🥛",
    }
    return emojis[category] || "🛒"
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition flex flex-col">
      <div className="bg-secondary/50 h-40 flex items-center justify-center text-5xl">
        {getCategoryEmoji(product.category)}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
        <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 flex-1">{product.description}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground">{product.stock} in stock</span>
        </div>

        {product.stock > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 bg-secondary rounded-lg p-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1 hover:bg-primary/10 rounded"
              >
                −
              </button>
              <span className="flex-1 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="p-1 hover:bg-primary/10 rounded"
              >
                +
              </button>
            </div>
            <Button
              onClick={handleAddToCart}
              className={`w-full transition ${added ? "bg-accent hover:bg-accent/90" : "bg-primary hover:bg-primary/90"}`}
            >
              <span className="mr-2">🛒</span>
              {added ? "Added!" : "Add to Cart"}
            </Button>
          </div>
        ) : (
          <Button disabled className="w-full opacity-50">
            Out of Stock
          </Button>
        )}
      </div>
    </Card>
  )
}
