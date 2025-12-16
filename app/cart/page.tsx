"use client"

import Link from "next/link"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/hooks/use-cart"

const PRODUCTS: Record<number, { name: string; price: number; category: string; image: string }> = {
  1: { name: "Fresh Apples", price: 4.99, category: "Fruits", image: "🍎" },
  2: { name: "Organic Carrots", price: 2.99, category: "Vegetables", image: "🥕" },
  3: { name: "Ripe Bananas", price: 1.99, category: "Fruits", image: "🍌" },
  4: { name: "Fresh Broccoli", price: 3.49, category: "Vegetables", image: "🥦" },
  5: { name: "Tomatoes", price: 3.99, category: "Vegetables", image: "🍅" },
  6: { name: "Strawberries", price: 5.99, category: "Fruits", image: "🍓" },
  7: { name: "Milk (1L)", price: 2.49, category: "Dairy", image: "🥛" },
  8: { name: "Cheese", price: 4.99, category: "Dairy", image: "🧀" },
}

export default function CartPage() {
  const { items, loading, removeItem, updateQuantity } = useCart()

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const deliveryFee = subtotal > 50 ? 0 : 4.99
  const total = subtotal + tax + deliveryFee

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading cart...</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <Link href="/products" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
              <span>←</span>
              Continue Shopping
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Shopping Cart</h1>
          </div>

          {items.length === 0 ? (
            <Card className="p-12 text-center">
              <span className="text-6xl text-muted-foreground mx-auto mb-4 opacity-50 block">🛍️</span>
              <h2 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Add some fresh groceries to get started!</p>
              <Link href="/products">
                <Button className="bg-primary hover:bg-primary/90">Start Shopping</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <Card className="overflow-hidden">
                  <div className="divide-y divide-border">
                    {items.map((item) => {
                      const product = PRODUCTS[item.productId] || {
                        name: item.name,
                        price: item.price,
                        category: "Product",
                        image: "🛒",
                      }
                      return (
                        <div key={item.productId} className="p-6 flex gap-4">
                          <div className="text-4xl">{product.image}</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{product.name}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{product.category}</p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2 bg-secondary rounded-lg p-2">
                                <button
                                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                  className="px-2 py-1 hover:bg-primary/10 rounded"
                                >
                                  −
                                </button>
                                <span className="w-8 text-center font-medium">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                  className="px-2 py-1 hover:bg-primary/10 rounded"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                onClick={() => removeItem(item.productId)}
                                className="text-destructive hover:bg-destructive/10 p-2 rounded"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                            <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </div>

              {/* Order Summary */}
              <div>
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Tax (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Delivery</span>
                      <span className={deliveryFee === 0 ? "text-accent" : ""}>
                        {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                    {subtotal < 50 && (
                      <p className="text-xs text-muted-foreground">
                        Add ${(50 - subtotal).toFixed(2)} more for free delivery
                      </p>
                    )}
                    <div className="border-t border-border pt-4 flex justify-between text-lg font-bold text-foreground">
                      <span>Total</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <Link href="/checkout">
                    <Button className="w-full bg-primary hover:bg-primary/90 mb-3">Proceed to Checkout</Button>
                  </Link>
                  <Link href="/products">
                    <Button variant="outline" className="w-full bg-transparent">
                      Continue Shopping
                    </Button>
                  </Link>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
