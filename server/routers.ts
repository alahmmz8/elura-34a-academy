import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { settings, adminUsers } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { createCheckoutSession, verifyWebhookSignature, getCheckoutSession } from "./stripe";
import { sendOrderConfirmationEmail } from "./email";
import crypto from "crypto";


function computeAdminToken(code: string) {
  const secret = process.env.ADMIN_TOKEN_SECRET || process.env.JWT_SECRET || "dev-secret";
  return crypto.createHmac("sha256", secret).update(code).digest("hex");
}

function requireAdmin(ctx: any) {
  const code = process.env.ADMIN_CODE || "";
  const expected = computeAdminToken(code);
  const token = (ctx.req?.headers?.["x-admin-token"] as string | undefined) || "";
  if (!code || !token || token !== expected) {
    throw new Error("UNAUTHORIZED_ADMIN");
  }
}

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  // Admin dashboard (protected via x-admin-token)
  admin: router({
    login: publicProcedure
      .input(z.object({ code: z.string() }))
      .mutation(async ({ input }) => {
        const expectedCode = process.env.ADMIN_CODE || "";
        if (!expectedCode || input.code !== expectedCode) {
          throw new Error("INVALID_ADMIN_CODE");
        }
        return { token: computeAdminToken(input.code) };
      }),

    settings: router({
      list: publicProcedure.query(async ({ ctx }) => {
        requireAdmin(ctx);
        return await db.getAllSettings();
      }),
      upsert: publicProcedure
        .input(
          z.object({
            key: z.string(),
            value: z.string(),
            category: z.string(),
            language: z.string().optional().nullable(),
          })
        )
        .mutation(async ({ input, ctx }) => {
          requireAdmin(ctx);
          return await db.upsertSetting({
            key: input.key,
            value: input.value,
            category: input.category,
            language: input.language ?? null,
          });
        }),
    }),

    products: router({
      list: publicProcedure.query(async ({ ctx }) => {
        requireAdmin(ctx);
        return await db.getAllProducts();
      }),
      upsert: publicProcedure
        .input(
          z.object({
            id: z.number().optional(),
            name: z.string(),
            nameAr: z.string().optional().nullable(),
            nameDe: z.string().optional().nullable(),
            description: z.string().optional().nullable(),
            descriptionAr: z.string().optional().nullable(),
            descriptionDe: z.string().optional().nullable(),
            price: z.number(),
            originalPrice: z.number().optional().nullable(),
            currency: z.string().optional().default("EUR"),
            fileUrl: z.string().optional().nullable(),
            fileKey: z.string().optional().nullable(),
            productType: z.enum(["book", "course", "pdf", "equipment"]).optional().default("book"),
            isActive: z.number().optional().default(1),
          })
        )
        .mutation(async ({ input, ctx }) => {
          requireAdmin(ctx);
          return await db.upsertProduct({
            ...input,
            currency: input.currency ?? "EUR",
            originalPrice: input.originalPrice ?? null,
          } as any);
        }),
      delete: publicProcedure
        .input(z.object({ id: z.number() }))
        .mutation(async ({ input, ctx }) => {
          requireAdmin(ctx);
          await db.deleteProduct(input.id);
          return { success: true };
        }),
    }),

    orders: router({
      list: publicProcedure.query(async ({ ctx }) => {
        requireAdmin(ctx);
        return await db.getAllOrders();
      }),
    }),
  }),


  // Products router
  products: router({
    list: publicProcedure.query(async () => {
      return await db.getAllActiveProducts();
    }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getProductById(input.id);
      }),
  }),

  // Stripe payment router
  stripe: router({
    createCheckout: publicProcedure
      .input(
        z.object({
          productId: z.number(),
          customerEmail: z.string().email().optional(),
          customerLanguage: z.enum(["ar", "de", "en"]).default("en"),
        })
      )
      .mutation(async ({ input }) => {
        // Get product details
        const product = await db.getProductById(input.productId);
        if (!product) {
          throw new Error("Product not found");
        }

        // Determine product name based on language
        let productName = product.name;
        if (input.customerLanguage === "ar" && product.nameAr) {
          productName = product.nameAr;
        } else if (input.customerLanguage === "de" && product.nameDe) {
          productName = product.nameDe;
        } else if (input.customerLanguage === "en" && product.nameEn) {
          productName = product.nameEn;
        }

        // Get base URL from environment or request
        const baseUrl = process.env.VITE_APP_URL || "https://elura-34a-payment-system.manus.space";

        // Create Stripe Checkout Session
        const session = await createCheckoutSession({
          productId: product.id,
          productName,
          productPrice: product.price,
          currency: product.currency,
          customerEmail: input.customerEmail,
          customerLanguage: input.customerLanguage,
          successUrl: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${baseUrl}/cancel`,
        });

        // Create order in database
        await db.createOrder({
          productId: product.id,
          customerEmail: input.customerEmail || "",
          customerLanguage: input.customerLanguage,
          stripeSessionId: session.id,
          paymentStatus: "pending",
          amount: product.price,
          currency: product.currency,
        });

        return {
          sessionId: session.id,
          url: session.url,
        };
      }),

    // Webhook handler for Stripe events
    webhook: publicProcedure
      .input(
        z.object({
          payload: z.string(),
          signature: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
        
        if (!webhookSecret) {
          throw new Error("Webhook secret not configured");
        }

        // Verify webhook signature
        const event = verifyWebhookSignature(
          input.payload,
          input.signature,
          webhookSecret
        );

        // Handle different event types
        if (event.type === "checkout.session.completed") {
          const session = event.data.object as any;
          
          // Get order from database
          const order = await db.getOrderBySessionId(session.id);
          if (!order) {
            throw new Error("Order not found");
          }

          // Update order status
          await db.updateOrderPaymentStatus(
            session.id,
            "paid",
            session.payment_intent
          );

          // Get product details
          const product = await db.getProductById(order.productId);
          if (!product) {
            throw new Error("Product not found");
          }

          // Generate download URL (use product fileUrl from S3)
          const downloadUrl = product.fileUrl || "";

          // Send confirmation email
          if (order.customerEmail && !order.emailSent) {
            try {
              await sendOrderConfirmationEmail({
                customerEmail: order.customerEmail,
                customerName: order.customerName || "Customer",
                productName: product.name,
                downloadUrl,
                language: (order.customerLanguage as "ar" | "de" | "en") || "en",
              });

              // Mark email as sent
              await db.markOrderEmailSent(order.id);
            } catch (emailError) {
              console.error("[Webhook] Error sending email:", emailError);
            }
          }
        }

        return { received: true };
      }),

    // Get session details (for success page)
    getSession: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        const session = await getCheckoutSession(input.sessionId);
        const order = await db.getOrderBySessionId(input.sessionId);
        
        if (!order) {
          throw new Error("Order not found");
        }

        const product = await db.getProductById(order.productId);
        
        return {
          session,
          order,
          product,
        };
      }),
  }),

  // Admin router
  admin: router({
    // Simple password-based login (for demo purposes)
    login: publicProcedure
      .input(z.object({ password: z.string() }))
      .mutation(async ({ input }) => {
        // Simple password check (in production, use proper auth)
        const isValid = input.password === "admin123";
        return { success: isValid };
      }),

    // Get all settings
    getSettings: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return {};
      const allSettings = await db.select().from(settings);
      const settingsObj: Record<string, any> = {};
      allSettings.forEach((s) => {
        settingsObj[s.key] = s.value;
      });
      return settingsObj;
    }),

    // Update settings
    updateSettings: publicProcedure
      .input(z.object({ settings: z.record(z.string(), z.string()) }))
      .mutation(async ({ input }) => {
        // Update each setting
        const db = await getDb();
        if (!db) return { success: false };
        for (const [key, value] of Object.entries(input.settings)) {
          await db
            .insert(settings)
            .values({
              key: key as string,
              value: value as string,
              category: "contact",
              language: null,
              updatedAt: new Date(),
            })
            .onDuplicateKeyUpdate({
              set: { value: value as string, updatedAt: new Date() },
            });
        }
        return { success: true };
      }),

    // Get all products
    getProducts: publicProcedure.query(async () => {
      return await db.getAllProducts();
    }),

    // Get all orders
    getOrders: publicProcedure.query(async () => {
      return await db.getAllOrders();
    }),
  }),
});

export type AppRouter = typeof appRouter;
