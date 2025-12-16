import { NextResponse } from "next/server"

// In production, this would be stored in a database or session
const carts = new Map()

export async function GET(request: Request) {
  const userId = request.headers.get("x-user-id") || "guest"
  const cart = carts.get(userId) || { items: [], total: 0 }
  return NextResponse.json(cart)
}

export async function POST(request: Request) {
  try {
    const userId = request.headers.get("x-user-id") || "guest"
    const { productId, quantity } = await request.json()

    const cart = carts.get(userId) || { items: [], total: 0 }

    const existingItem = cart.items.find((item: any) => item.productId === productId)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({ productId, quantity })
    }

    cart.total = cart.items.reduce((sum: number, item: any) => sum + item.quantity * 10, 0)
    carts.set(userId, cart)

    return NextResponse.json(cart)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 })
  }
}
