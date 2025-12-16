interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface OrderData {
  orderId: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  subtotal: number
  tax: number
  delivery: number
  total: number
  shippingAddress: string
  orderDate: string
}

/**
 * Generate order confirmation email for customer
 */
export function generateCustomerOrderConfirmationEmail(order: OrderData): string {
  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
        <strong>${item.name}</strong>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">
        ${item.quantity}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
        $${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>
  `,
    )
    .join("")

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2d7a4a; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
          .order-details { background-color: white; padding: 15px; border-radius: 4px; margin: 15px 0; }
          .footer { background-color: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #6b7280; }
          table { width: 100%; border-collapse: collapse; }
          .total-row { font-weight: bold; background-color: #f0fdf4; }
          .button { display: inline-block; background-color: #2d7a4a; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Order Confirmation</h1>
            <p>Thank you for your order!</p>
          </div>

          <div class="content">
            <p>Hi ${order.customerName},</p>
            
            <p>Your order has been confirmed and is being prepared for delivery. Here are your order details:</p>

            <div class="order-details">
              <p><strong>Order ID:</strong> #${order.orderId}</p>
              <p><strong>Order Date:</strong> ${order.orderDate}</p>
              <p><strong>Delivery Address:</strong> ${order.shippingAddress}</p>
            </div>

            <h3>Order Items</h3>
            <table>
              <thead>
                <tr style="background-color: #f3f4f6;">
                  <th style="padding: 12px; text-align: left;">Product</th>
                  <th style="padding: 12px; text-align: center;">Quantity</th>
                  <th style="padding: 12px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
                <tr class="total-row">
                  <td colspan="2" style="padding: 12px; text-align: right;">Subtotal:</td>
                  <td style="padding: 12px; text-align: right;">$${order.subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colspan="2" style="padding: 12px; text-align: right;">Tax:</td>
                  <td style="padding: 12px; text-align: right;">$${order.tax.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colspan="2" style="padding: 12px; text-align: right;">Delivery:</td>
                  <td style="padding: 12px; text-align: right;">$${order.delivery.toFixed(2)}</td>
                </tr>
                <tr class="total-row" style="font-size: 16px;">
                  <td colspan="2" style="padding: 12px; text-align: right;">Total:</td>
                  <td style="padding: 12px; text-align: right;">$${order.total.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <p style="margin-top: 20px;">
              You will receive a tracking update once your order is out for delivery. If you have any questions, please contact our support team.
            </p>

            <center>
              <a href="https://grocify.com/orders/${order.orderId}" class="button">Track Your Order</a>
            </center>
          </div>

          <div class="footer">
            <p>Grocify - Fresh Groceries Delivered</p>
            <p>support@grocify.com | +1 (555) 123-4567</p>
            <p>&copy; 2025 Grocify. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `
}

/**
 * Generate order notification email for owner/admin
 */
export function generateOwnerOrderNotificationEmail(order: OrderData): string {
  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `,
    )
    .join("")

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #1f2937; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
          .alert { background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 15px 0; }
          table { width: 100%; border-collapse: collapse; }
          .footer { background-color: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Order Received</h1>
            <p>Order #${order.orderId}</p>
          </div>

          <div class="content">
            <div class="alert">
              <strong>New Order Alert:</strong> A new order has been placed and requires attention.
            </div>

            <h3>Customer Information</h3>
            <p>
              <strong>Name:</strong> ${order.customerName}<br>
              <strong>Email:</strong> ${order.customerEmail}<br>
              <strong>Delivery Address:</strong> ${order.shippingAddress}
            </p>

            <h3>Order Details</h3>
            <p>
              <strong>Order ID:</strong> #${order.orderId}<br>
              <strong>Order Date:</strong> ${order.orderDate}<br>
              <strong>Total Amount:</strong> $${order.total.toFixed(2)}
            </p>

            <h3>Items Ordered</h3>
            <table>
              <thead>
                <tr style="background-color: #f3f4f6;">
                  <th style="padding: 12px; text-align: left;">Product</th>
                  <th style="padding: 12px; text-align: center;">Qty</th>
                  <th style="padding: 12px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
                <tr style="font-weight: bold; background-color: #f0fdf4;">
                  <td colspan="2" style="padding: 12px; text-align: right;">Total:</td>
                  <td style="padding: 12px; text-align: right;">$${order.total.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <p style="margin-top: 20px; color: #6b7280;">
              Please process this order and arrange for delivery. Update the customer once the order is dispatched.
            </p>
          </div>

          <div class="footer">
            <p>Grocify Admin Notification</p>
            <p>This is an automated message. Do not reply to this email.</p>
          </div>
        </div>
      </body>
    </html>
  `
}
