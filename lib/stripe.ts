import { loadStripe } from "@stripe/stripe-js";
import Stripe from "stripe";

// Test keys - NEVER commit these to production!
const TEST_PUBLISHABLE_KEY = "pk_test_your_test_publishable_key";
const TEST_SECRET_KEY = "sk_test_your_test_secret_key";

// Client-side Stripe
export const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? TEST_PUBLISHABLE_KEY
);

// Server-side Stripe
let stripeInstance: Stripe | null = null;

export const getStripe = (): Stripe => {
  if (stripeInstance) return stripeInstance;

  const secretKey = process.env.STRIPE_SECRET_KEY ?? TEST_SECRET_KEY;
  stripeInstance = new Stripe(secretKey, {
    apiVersion: "2023-10-16",
  });
  return stripeInstance;
};

export const stripe = getStripe();

// ... rest of your functions (formatAmountForDisplay, etc.) remain the same ...