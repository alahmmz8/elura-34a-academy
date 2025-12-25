import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import {
  InsertUser,
  users,
  products,
  InsertProduct,
  orders,
  InsertOrder,
  settings,
  InsertSetting,
} from "../drizzle/schema";

let _pool: mysql.Pool | null = null;
let _db: ReturnType<typeof drizzle> | null = null;

function getPool() {
  if (_pool) return _pool;
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  _pool = mysql.createPool(url);
  return _pool;
}

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (_db) return _db;
  const pool = getPool();
  if (!pool) return null;
  _db = drizzle(pool);
  return _db;
}

/* -------------------- Users -------------------- */
export async function upsertUser(user: InsertUser) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  // Upsert by openId
  const existing = await db.select().from(users).where(eq(users.openId, user.openId)).limit(1);
  if (existing.length) {
    await db.update(users).set(user).where(eq(users.openId, user.openId));
    return existing[0];
  }
  await db.insert(users).values(user);
  const created = await db.select().from(users).where(eq(users.openId, user.openId)).limit(1);
  return created[0];
}

/* -------------------- Products -------------------- */
export async function getAllActiveProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).where(eq(products.isActive, 1)).orderBy(desc(products.updatedAt));
}

export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).orderBy(desc(products.updatedAt));
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length ? result[0] : undefined;
}

export async function upsertProduct(product: InsertProduct & { id?: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (product.id) {
    const { id, ...data } = product;
    await db.update(products).set(data).where(eq(products.id, id));
    return await getProductById(id);
  }
  await db.insert(products).values(product as InsertProduct);
  // Return latest
  const list = await getAllProducts();
  return list[0];
}

export async function deleteProduct(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(products).where(eq(products.id, id));
}

/* -------------------- Orders -------------------- */
export async function createOrder(order: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(orders).values(order);
}

export async function getOrderBySessionId(sessionId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.stripeSessionId, sessionId))
    .limit(1);
  return result.length ? result[0] : undefined;
}

export async function updateOrderPaymentStatus(
  sessionId: string,
  status: "pending" | "paid" | "failed" | "refunded",
  paymentIntentId?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData: any = { paymentStatus: status };
  if (paymentIntentId) updateData.stripePaymentIntentId = paymentIntentId;
  await db.update(orders).set(updateData).where(eq(orders.stripeSessionId, sessionId));
}

export async function markOrderEmailSent(orderId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(orders).set({ emailSent: 1 }).where(eq(orders.id, orderId));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(orders).orderBy(desc(orders.createdAt));
}

/* -------------------- Settings -------------------- */
export async function getAllSettings() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(settings).orderBy(desc(settings.updatedAt));
}

export async function upsertSetting(input: Omit<InsertSetting, "id" | "updatedAt">) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(settings).where(eq(settings.key, input.key)).limit(1);
  if (existing.length) {
    await db.update(settings).set(input).where(eq(settings.key, input.key));
    return (await db.select().from(settings).where(eq(settings.key, input.key)).limit(1))[0];
  }
  await db.insert(settings).values(input as InsertSetting);
  return (await db.select().from(settings).where(eq(settings.key, input.key)).limit(1))[0];
}
