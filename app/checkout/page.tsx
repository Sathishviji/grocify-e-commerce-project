"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isAuthenticated, getUser } from "@/lib/auth";

interface OrderData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  cardExpiry: string;
  cardCVC: string;
}

const PRODUCTS: Record<number, any> = {
  1: { name: "Fresh Apples", price: 4.99 },
  2: { name: "Organic Carrots", price: 2.99 },
  3: { name: "Ripe Bananas", price: 1.99 },
  4: { name: "Fresh Broccoli", price: 3.49 },
  5: { name: "Tomatoes", price: 3.99 },
  6: { name: "Strawberries", price: 5.99 },
  7: { name: "Milk (1L)", price: 2.49 },
  8: { name: "Cheese", price: 4.99 },
};

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation">(
    "shipping"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [orderData, setOrderData] = useState<OrderData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
  });

  useEffect(() => {
    const checkAuth = () => {
      if (!isAuthenticated()) {
        router.push(
          "/login?redirect=/checkout&message=Please sign in to complete your purchase"
        );
        return;
      }
      const userData = getUser();
      setUser(userData);
      // Pre-fill email from user data
      if (userData?.email) {
        setOrderData((prev) => ({ ...prev, email: userData.email }));
      }
      setIsCheckingAuth(false);
    };

    checkAuth();
  }, [router]);

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <Card className="p-8 text-center">
            <p className="text-foreground">Loading...</p>
          </Card>
        </div>
        <Footer />
      </main>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({ ...prev, [name]: value }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      orderData.firstName &&
      orderData.lastName &&
      orderData.address &&
      orderData.city
    ) {
      setError(null);
      setStep("payment");
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok) {
        setStep("confirmation");
        // Clear cart after successful order
        localStorage.removeItem("cart");
      } else {
        setError(
          data.error ||
            "Order placed but there was an issue sending confirmation email. Please check your email."
        );
        if (data.success) {
          // Order was successful even if email failed
          setTimeout(() => {
            setStep("confirmation");
            localStorage.removeItem("cart");
          }, 2000);
        }
      }
    } catch (error) {
      console.error("Order failed:", error);
      setError("An error occurred while placing your order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const subtotal = 45.5;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            {step !== "confirmation" && (
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-primary hover:underline mb-4"
              >
                <span>←</span>
                Back to Cart
              </Link>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Checkout
            </h1>
          </div>

          {step === "confirmation" ? (
            <Card className="p-12 text-center">
              <span className="text-6xl text-accent mx-auto mb-4 block">
                ✅
              </span>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Order Confirmed!
              </h2>
              <p className="text-muted-foreground mb-6">
                Thank you for your order. Your groceries will be delivered
                within 2-3 hours.
              </p>
              <p className="text-sm text-muted-foreground mb-8">
                Order confirmation has been sent to {orderData.email}
              </p>
              <div className="space-y-3">
                <Link href="/products">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Continue Shopping
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full bg-transparent">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm">{error}</p>
                  </div>
                )}

                {/* Progress Indicator */}
                <div className="flex gap-4 mb-8">
                  <div
                    className={`flex-1 h-2 rounded-full ${
                      step === "shipping" ||
                      step === "payment" ||
                      step === "confirmation"
                        ? "bg-primary"
                        : "bg-border"
                    }`}
                  />
                  <div
                    className={`flex-1 h-2 rounded-full ${
                      step === "payment" || step === "confirmation"
                        ? "bg-primary"
                        : "bg-border"
                    }`}
                  />
                  <div
                    className={`flex-1 h-2 rounded-full ${
                      step === "confirmation" ? "bg-primary" : "bg-border"
                    }`}
                  />
                </div>

                {step === "shipping" && (
                  <Card className="p-6">
                    <h2 className="text-xl font-bold text-foreground mb-6">
                      Shipping Address
                    </h2>
                    <form onSubmit={handleShippingSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={orderData.firstName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Last Name
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={orderData.lastName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={orderData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={orderData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={orderData.address}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            City
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={orderData.city}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            State
                          </label>
                          <input
                            type="text"
                            name="state"
                            value={orderData.state}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            ZIP Code
                          </label>
                          <input
                            type="text"
                            name="zipCode"
                            value={orderData.zipCode}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90"
                      >
                        Continue to Payment
                      </Button>
                    </form>
                  </Card>
                )}

                {step === "payment" && (
                  <Card className="p-6">
                    <h2 className="text-xl font-bold text-foreground mb-6">
                      Payment Information
                    </h2>
                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={orderData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="cardExpiry"
                            value={orderData.cardExpiry}
                            onChange={handleInputChange}
                            placeholder="MM/YY"
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            CVC
                          </label>
                          <input
                            type="text"
                            name="cardCVC"
                            value={orderData.cardCVC}
                            onChange={handleInputChange}
                            placeholder="123"
                            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setStep("shipping")}
                          className="flex-1"
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          className="flex-1 bg-primary hover:bg-primary/90"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <span className="mr-2">⏳</span>
                              Processing...
                            </>
                          ) : (
                            "Place Order"
                          )}
                        </Button>
                      </div>
                    </form>
                  </Card>
                )}
              </div>

              {/* Order Summary */}
              <div>
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-foreground mb-6">
                    Order Summary
                  </h2>
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    {Object.entries(PRODUCTS).map(([id, product]) => (
                      <div key={id} className="flex justify-between text-sm">
                        <span className="text-foreground">{product.name}</span>
                        <span className="text-muted-foreground">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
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
                      <span className="text-accent">Free</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between text-lg font-bold text-foreground">
                      <span>Total</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
