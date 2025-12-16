"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { validateCardNumber, validateCardExpiry, validateCVC, formatCardNumber } from "@/lib/payment-utils"
import { AlertCircle, Loader2 } from "lucide-react"

interface PaymentFormProps {
  amount: number
  email: string
  onSuccess: (paymentId: string) => void
  onError: (error: string) => void
}

export function PaymentForm({ amount, email, onSuccess, onError }: PaymentFormProps) {
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCVC, setCardCVC] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "")
    if (/^\d*$/.test(value) && value.length <= 19) {
      setCardNumber(formatCardNumber(value))
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4)
    }
    setCardExpiry(value)
  }

  const handleCVCChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 4) {
      setCardCVC(value)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validate inputs
    if (!validateCardNumber(cardNumber)) {
      setError("Invalid card number")
      return
    }

    if (!validateCardExpiry(cardExpiry)) {
      setError("Invalid expiry date")
      return
    }

    if (!validateCVC(cardCVC)) {
      setError("Invalid CVC")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          email,
          cardNumber: cardNumber.replace(/\s/g, ""),
          cardExpiry,
          cardCVC,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Payment failed")
        onError(data.error || "Payment failed")
        return
      }

      onSuccess(data.paymentId)
    } catch (err) {
      const errorMessage = "Payment processing failed"
      setError(errorMessage)
      onError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Card Number</label>
        <input
          type="text"
          value={cardNumber}
          onChange={handleCardNumberChange}
          placeholder="1234 5678 9012 3456"
          className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Expiry Date</label>
          <input
            type="text"
            value={cardExpiry}
            onChange={handleExpiryChange}
            placeholder="MM/YY"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">CVC</label>
          <input
            type="text"
            value={cardCVC}
            onChange={handleCVCChange}
            placeholder="123"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Processing Payment...
          </>
        ) : (
          `Pay $${amount.toFixed(2)}`
        )}
      </Button>
    </form>
  )
}
