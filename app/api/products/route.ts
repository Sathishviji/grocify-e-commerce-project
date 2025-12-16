import { NextResponse } from "next/server"

// Sample product data - in production, this would come from a database
const PRODUCTS = [
  { id: 1, name: "Fresh Apples", price: 4.99, category: "Fruits", description: "Crisp and juicy apples", stock: 50 },
  {
    id: 2,
    name: "Organic Carrots",
    price: 2.99,
    category: "Vegetables",
    description: "Fresh organic carrots",
    stock: 100,
  },
  { id: 3, name: "Ripe Bananas", price: 1.99, category: "Fruits", description: "Yellow ripe bananas", stock: 75 },
  {
    id: 4,
    name: "Fresh Broccoli",
    price: 3.49,
    category: "Vegetables",
    description: "Green fresh broccoli",
    stock: 40,
  },
  { id: 5, name: "Tomatoes", price: 3.99, category: "Vegetables", description: "Ripe red tomatoes", stock: 60 },
  { id: 6, name: "Strawberries", price: 5.99, category: "Fruits", description: "Sweet strawberries", stock: 30 },
  { id: 7, name: "Milk (1L)", price: 2.49, category: "Dairy", description: "Fresh whole milk", stock: 80 },
  { id: 8, name: "Cheese", price: 4.99, category: "Dairy", description: "Cheddar cheese block", stock: 45 },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")

  let filtered = PRODUCTS

  if (category) {
    filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase())
  }

  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()),
    )
  }

  return NextResponse.json(filtered)
}
