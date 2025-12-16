"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Product {
  id: number
  name: string
  price: number
  category: string
  stock: number
}

interface Order {
  id: string
  email: string
  firstName: string
  lastName: string
  total: number
  status: string
  createdAt: string
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders">("overview")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([fetch("/api/products"), fetch("/api/orders")])

      const productsData = await productsRes.json()
      const ordersData = await ordersRes.json()

      setProducts(productsData)
      setOrders(ordersData)
    } catch (error) {
      console.error("Failed to fetch data:", error)
    } finally {
      setLoading(false)
    }
  }

  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0)
  const totalOrders = orders.length
  const totalProducts = products.length
  const totalCustomers = new Set(orders.map((o) => o.email)).size

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage products, orders, and store analytics</p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 font-medium transition ${
                activeTab === "overview"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`px-4 py-2 font-medium transition ${
                activeTab === "products"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 font-medium transition ${
                activeTab === "orders"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Orders
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                      <p className="text-2xl font-bold text-foreground">${totalRevenue.toFixed(2)}</p>
                    </div>
                    <span className="text-4xl text-primary/20">📊</span>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                      <p className="text-2xl font-bold text-foreground">{totalOrders}</p>
                    </div>
                    <span className="text-4xl text-primary/20">🛒</span>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Products</p>
                      <p className="text-2xl font-bold text-foreground">{totalProducts}</p>
                    </div>
                    <span className="text-4xl text-primary/20">📦</span>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Customers</p>
                      <p className="text-2xl font-bold text-foreground">{totalCustomers}</p>
                    </div>
                    <span className="text-4xl text-primary/20">👥</span>
                  </div>
                </Card>
              </div>

              {/* Recent Orders */}
              <Card className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Order ID</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Customer</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-secondary/50">
                          <td className="py-3 px-4 text-foreground">{order.id}</td>
                          <td className="py-3 px-4 text-foreground">
                            {order.firstName} {order.lastName}
                          </td>
                          <td className="py-3 px-4 text-foreground font-semibold">${order.total?.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium">
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-foreground">Products</h2>
                <Link href="/admin/products/new">
                  <Button className="bg-primary hover:bg-primary/90 flex items-center gap-2">
                    <span>+</span>
                    Add Product
                  </Button>
                </Link>
              </div>

              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Price</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Stock</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-b border-border hover:bg-secondary/50">
                          <td className="py-3 px-4 text-foreground font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-foreground">{product.category}</td>
                          <td className="py-3 px-4 text-foreground">${product.price.toFixed(2)}</td>
                          <td className="py-3 px-4 text-foreground">{product.stock}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Link href={`/admin/products/${product.id}`}>
                                <Button size="sm" variant="outline" className="bg-transparent">
                                  ✏️
                                </Button>
                              </Link>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteProduct(product.id)}
                                className="bg-transparent text-destructive hover:bg-destructive/10"
                              >
                                🗑️
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-foreground">Orders</h2>

              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Order ID</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Customer</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-secondary/50">
                          <td className="py-3 px-4 text-foreground font-medium">{order.id}</td>
                          <td className="py-3 px-4 text-foreground">
                            {order.firstName} {order.lastName}
                          </td>
                          <td className="py-3 px-4 text-foreground">{order.email}</td>
                          <td className="py-3 px-4 text-foreground font-semibold">${order.total?.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium">
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
