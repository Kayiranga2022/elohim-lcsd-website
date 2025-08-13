"use client"

import { useState } from "react"
import { Elements } from "@stripe/react-stripe-js"
import { stripePromise } from "@/lib/stripe"
import CheckoutForm from "./CheckoutForm"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface StripeCheckoutProps {
  amount: number
  donationType: "one-time" | "monthly"
  projectId?: string
  projectTitle?: string
  donorInfo: {
    name: string
    email: string
    phone?: string
  }
  onSuccess?: () => void
}

export default function StripeCheckout({
  amount,
  donationType,
  projectId,
  projectTitle,
  donorInfo,
  onSuccess,
}: StripeCheckoutProps) {
  const [clientSecret, setClientSecret] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const createPaymentIntent = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency: "usd",
          donationType,
          projectId,
          donorInfo,
        }),
      })

      const data = await response.json()
      if (data.clientSecret) {
        setClientSecret(data.clientSecret)
        setDialogOpen(true)
      }
    } catch (error) {
      console.error("Error creating payment intent:", error)
    } finally {
      setLoading(false)
    }
  }

  const appearance = {
    theme: "stripe" as const,
    variables: {
      colorPrimary: "#16a34a",
    },
  }

  const options = {
    clientSecret,
    appearance,
  }

  return (
    <>
      <Button
        onClick={createPaymentIntent}
        disabled={loading || !donorInfo.name || !donorInfo.email}
        className="w-full bg-green-600 hover:bg-green-700"
      >
        {loading ? "Processing..." : `Donate $${amount}`}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Donation</DialogTitle>
          </DialogHeader>
          {clientSecret && (
            <Elements options={options} stripe={stripePromise}>
              <CheckoutForm
                amount={amount}
                donationType={donationType}
                projectTitle={projectTitle}
                onSuccess={() => {
                  setDialogOpen(false)
                  onSuccess?.()
                }}
              />
            </Elements>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
