import { NextResponse } from "next/server"
import { sendEmail } from "@/lib/email-service"
import { generateCustomerOrderConfirmationEmail, generateOwnerOrderNotificationEmail } from "@/lib/email-templates"
import { EMAIL_CONFIG } from "@/lib/email-config"

// In production, this would save to a database
const orders: any[] = []

function validateAuthToken(request: Request): boolean {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false
  }
  const token = authHeader.substring(7)
  return !!token
}

export async function POST(request: Request) {
  try {
    if (!validateAuthToken(request)) {
      return NextResponse.json({ error: "Unauthorized. Please log in to place an order." }, { status: 401 })
    }

    const orderData = await request.json()

    // Validate required fields
    if (!orderData.firstName || !orderData.email || !orderData.address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create order
    const order = {
      id: `ORD-${Date.now()}`,
      ...orderData,
      createdAt: new Date(),
      status: "confirmed",
    }

    orders.push(order)

    const emailsSent = {
      customer: false,
      owner: false,
    }
    const emailWarnings: string[] = []

    // Send confirmation email to customer (non-blocking)
    try {
      const customerEmailPayload = {
        to: orderData.email,
        subject: `Order Confirmation - #${order.id}`,
        html: generateCustomerOrderConfirmationEmail({
          orderId: order.id,
          customerName: orderData.firstName,
          customerEmail: orderData.email,
          items: orderData.items || [],
          subtotal: orderData.subtotal || 0,
          tax: orderData.tax || 0,
          delivery: orderData.delivery || 0,
          total: orderData.total || 0,
          shippingAddress: orderData.address,
          orderDate: new Date().toLocaleDateString(),
        }),
      }

      const customerEmailResult = await sendEmail(customerEmailPayload)
      emailsSent.customer = customerEmailResult.success
      if (!customerEmailResult.success) {
        emailWarnings.push(`Customer email notification: ${customerEmailResult.error}`)
      }
      console.log("[Order API] Customer email sent:", customerEmailResult)
    } catch (emailError) {
      console.error("[Order API] Customer email error:", emailError)
      emailWarnings.push("Failed to send customer confirmation email")
    }

    // Send notification email to owner/admin (non-blocking)
    try {
      const ownerEmailPayload = {
        to: EMAIL_CONFIG.OWNER_EMAIL,
        subject: `New Order Received - #${order.id}`,
        html: generateOwnerOrderNotificationEmail({
          orderId: order.id,
          customerName: orderData.firstName,
          customerEmail: orderData.email,
          items: orderData.items || [],
          subtotal: orderData.subtotal || 0,
          tax: orderData.tax || 0,
          delivery: orderData.delivery || 0,
          total: orderData.total || 0,
          shippingAddress: orderData.address,
          orderDate: new Date().toLocaleDateString(),
        }),
      }

      const ownerEmailResult = await sendEmail(ownerEmailPayload)
      emailsSent.owner = ownerEmailResult.success
      if (!ownerEmailResult.success) {
        emailWarnings.push(`Owner notification: ${ownerEmailResult.error}`)
      }
      console.log("[Order API] Owner email sent:", ownerEmailResult)
    } catch (emailError) {
      console.error("[Order API] Owner email error:", emailError)
      emailWarnings.push("Failed to send owner notification email")
    }

    return NextResponse.json({
      success: true,
      order,
      emailsSent,
      warnings: emailWarnings.length > 0 ? emailWarnings : undefined,
    })
  } catch (error) {
    console.error("[Order API] Error:", error)
    return NextResponse.json(
      { error: "Failed to create order", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const email = searchParams.get("email")

  if (email) {
    const userOrders = orders.filter((order) => order.email === email)
    return NextResponse.json(userOrders)
  }

  return NextResponse.json(orders)
}
