import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { headers } from "next/headers"

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const headersList = headers()
    const signature = headersList.get("stripe-signature")!

    let event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error("Webhook signature verification failed:", err)
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object

        // Save donation to database
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/donations`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              stripe_payment_id: paymentIntent.id,
              amount: paymentIntent.amount / 100,
              currency: paymentIntent.currency,
              donor_name: paymentIntent.metadata.donorName,
              donor_email: paymentIntent.metadata.donorEmail,
              donor_phone: paymentIntent.metadata.donorPhone,
              donation_type: paymentIntent.metadata.donationType,
              project_id: paymentIntent.metadata.projectId || null,
              status: "completed",
            }),
          })

          if (!response.ok) {
            console.error("Failed to save donation to database")
          }
        } catch (error) {
          console.error("Error saving donation:", error)
        }
        break

      case "payment_intent.payment_failed":
        console.log("Payment failed:", event.data.object)
        break

      default:
        console.log(`Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }
}
