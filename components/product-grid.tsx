"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import Image from "next/image"

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Fresh Apples", price: 4.99, category: "Fruits", image: "/fresh-red-apples.png" },
  { id: 2, name: "Organic Carrots", price: 2.99, category: "Vegetables", image: "/organic-carrots.png" },
  { id: 3, name: "Ripe Bananas", price: 1.99, category: "Fruits", image: "/ripe-yellow-bananas.jpg" },
  { id: 4, name: "Fresh Broccoli", price: 3.49, category: "Vegetables", image: "/fresh-broccoli.png" },
  { id: 5, name: "Tomatoes", price: 3.99, category: "Vegetables", image: "/fresh-tomatoes.png" },
  { id: 6, name: "Strawberries", price: 5.99, category: "Fruits", image: "/fresh-strawberries.png" },
  { id: 7, name: "Milk (1L)", price: 2.49, category: "Dairy", image: "/vintage-milk-bottle.png" },
  { id: 8, name: "Cheese", price: 4.99, category: "Dairy", image: "/cheese-block.png" },
]

export function ProductGrid() {
  const { addItem } = useCart()
  const [addedId, setAddedId] = useState<number | null>(null)

  const handleAddToCart = (product: (typeof SAMPLE_PRODUCTS)[0]) => {
    addItem({ id: product.id, name: product.name, price: product.price }, 1)
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 2000)
  }

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Featured Products</h2>
          <p className="text-muted-foreground">Browse our selection of fresh, quality groceries</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAMPLE_PRODUCTS.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition group">
              <div className="relative h-40 bg-secondary/50 overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-semibold text-foreground mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                  <Button
                    size="sm"
                    className={`${addedId === product.id ? "bg-accent" : "bg-primary"} hover:bg-primary/90`}
                    onClick={() => handleAddToCart(product)}
                  >
                    {addedId === product.id ? "Added ✓" : "Add to Cart"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
