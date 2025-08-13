"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Download, Home, Heart } from "lucide-react"
import Link from "next/link"

export default function DonationSuccess() {
  const searchParams = useSearchParams()
  const [paymentIntent, setPaymentIntent] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const paymentIntentId = searchParams.get("payment_intent")
    if (paymentIntentId) {
      // In a real app, you'd fetch payment details from your backend
      setPaymentIntent({
        id: paymentIntentId,
        amount: 100, // This would come from your backend
        status: "succeeded",
      })
    }
    setLoading(false)
  }, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Processing your donation...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-600">Thank You for Your Donation!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-4">Donation Details</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span>Payment ID:</span>
                  <span className="font-mono text-sm">{paymentIntent?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span className="font-semibold">${paymentIntent?.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="text-green-600 capitalize">{paymentIntent?.status}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="text-gray-600">
              <p>Your donation will help us continue our mission of sustainable community development.</p>
              <p className="mt-2">A receipt has been sent to your email address.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Download Receipt
              </Button>
              <Link href="/">
                <Button className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                  <Home className="w-4 h-4" />
                  Return Home
                </Button>
              </Link>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold mb-2">Share Your Impact</h4>
              <p className="text-sm text-gray-600 mb-4">
                Help us spread the word about our mission and encourage others to get involved.
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" size="sm">
                  Share on Facebook
                </Button>
                <Button variant="outline" size="sm">
                  Share on Twitter
                </Button>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <Heart className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-800">
                Thank you for being part of our community and supporting sustainable development in Rwanda.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
