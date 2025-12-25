import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Stripe Payment System", () => {
  it("should list products", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const products = await caller.products.list();
    
    expect(Array.isArray(products)).toBe(true);
    // Should have at least the Sachkunde book
    expect(products.length).toBeGreaterThanOrEqual(1);
    
    if (products.length > 0) {
      const product = products[0];
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('currency');
    }
  });

  it("should get product by ID", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const product = await caller.products.getById({ id: 1 });
    
    if (product) {
      expect(product.id).toBe(1);
      expect(product.name).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.currency).toBe('EUR');
      expect(product.fileUrl).toBeTruthy();
    }
  });

  it("should create checkout session with valid product", async () => {
    // Skip test if Stripe is not configured
    if (!process.env.STRIPE_SECRET_KEY) {
      console.log('Stripe API key not configured - test skipped');
      return;
    }

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.stripe.createCheckout({
      productId: 1,
      customerEmail: "test@example.com",
      customerLanguage: "en",
    });

    expect(result).toHaveProperty('sessionId');
    expect(result).toHaveProperty('url');
    expect(result.sessionId).toBeTruthy();
    expect(result.url).toContain('stripe.com');
  });

  it("should fail with invalid product ID", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.stripe.createCheckout({
        productId: 99999,
        customerLanguage: "en",
      })
    ).rejects.toThrow();
  });
});
