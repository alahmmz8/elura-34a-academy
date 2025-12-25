import Stripe from 'stripe';

// Initialize Stripe with secret key
// The secret key will be provided via environment variables
const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';

if (!stripeSecretKey) {
  console.warn('[Stripe] STRIPE_SECRET_KEY not found in environment variables');
}

// Only initialize Stripe if API key is available
export const stripe = stripeSecretKey 
  ? new Stripe(stripeSecretKey, { typescript: true })
  : null;

/**
 * Create a Stripe Checkout Session for a product
 */
export async function createCheckoutSession({
  productId,
  productName,
  productPrice,
  currency = 'EUR',
  customerEmail,
  customerLanguage = 'en',
  successUrl,
  cancelUrl,
}: {
  productId: number;
  productName: string;
  productPrice: number; // Price in cents
  currency?: string;
  customerEmail?: string;
  customerLanguage?: string;
  successUrl: string;
  cancelUrl: string;
}) {
  if (!stripe) {
    throw new Error('Stripe is not initialized. Please check STRIPE_SECRET_KEY environment variable.');
  }
  
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: productName,
            },
            unit_amount: productPrice,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customerEmail,
      metadata: {
        productId: productId.toString(),
        customerLanguage,
      },
    });

    return session;
  } catch (error) {
    console.error('[Stripe] Error creating checkout session:', error);
    throw error;
  }
}

/**
 * Verify Stripe webhook signature
 */
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string,
  webhookSecret: string
): Stripe.Event {
  if (!stripe) {
    throw new Error('Stripe is not initialized. Please check STRIPE_SECRET_KEY environment variable.');
  }
  
  try {
    return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error('[Stripe] Webhook signature verification failed:', error);
    throw error;
  }
}

/**
 * Retrieve a Checkout Session by ID
 */
export async function getCheckoutSession(sessionId: string) {
  if (!stripe) {
    throw new Error('Stripe is not initialized. Please check STRIPE_SECRET_KEY environment variable.');
  }
  
  try {
    return await stripe.checkout.sessions.retrieve(sessionId);
  } catch (error) {
    console.error('[Stripe] Error retrieving checkout session:', error);
    throw error;
  }
}
