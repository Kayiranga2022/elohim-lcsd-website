"use client"

import type React from "react"

import { useState } from "react"
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface CheckoutFormProps {
  amount: number
  donationType: "one-time" | "monthly"
  projectTitle?: string
  onSuccess?: () => void
}

export default function CheckoutForm({ amount, donationType, projectTitle, onSuccess }: CheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string>("")

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setLoading(true)

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/donate/success`,
      },
    })

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred")
      } else {
        setMessage("An unexpected error occurred.")
      }
    } else {
      // Payment succeeded
      onSuccess?.()
      router.push("/donate/success")
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg">Donation Summary</h3>
        <div className="mt-2 space-y-1">
          <div className="flex justify-between">
            <span>Amount:</span>
            <span className="font-semibold">${amount}</span>
          </div>
          <div className="flex justify-between">
            <span>Type:</span>
            <span className="capitalize">{donationType}</span>
          </div>
          {projectTitle && (
            <div className="flex justify-between">
              <span>Project:</span>
              <span className="text-sm">{projectTitle}</span>
            </div>
          )}
        </div>
      </div>

      <PaymentElement />

      {message && <div className="text-red-600 text-sm">{message}</div>}

      <Button type="submit" disabled={!stripe || loading} className="w-full bg-green-600 hover:bg-green-700">
        {loading ? "Processing..." : `Complete ${donationType} Donation`}
      </Button>
    </form>
  )
}
