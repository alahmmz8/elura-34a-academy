import { drizzle } from 'drizzle-orm/mysql2';
import { products } from './drizzle/schema.js';
import dotenv from 'dotenv';

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

async function seedProduct() {
  try {
    console.log('Adding Sachkunde §34a book to database...');
    
    const result = await db.insert(products).values({
      name: 'Sachkunde §34a (IHK) Book',
      nameAr: 'كتاب Sachkunde §34a (IHK) باللغة العربية',
      nameDe: 'Sachkunde §34a (IHK) Lehrbuch',
      nameEn: 'Sachkunde §34a (IHK) Book',
      description: 'Complete guide for Sachkunde §34a exam preparation',
      descriptionAr: 'دليل شامل ومبسط لضمان نجاحك من أول مرة في امتحان Sachkunde §34a',
      descriptionDe: 'Vollständiger Leitfaden zur Vorbereitung auf die Sachkunde §34a Prüfung',
      descriptionEn: 'Complete guide for Sachkunde §34a exam preparation',
      price: 5000, // €50.00 in cents
      originalPrice: 10000, // €100.00 in cents (50% discount)
      currency: 'EUR',
      fileUrl: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663262341260/iSOAJqswwxorQmPa.pdf',
      fileKey: 'IHK-Lehrbuch2022.pdf',
      productType: 'book',
      isActive: 1,
    });

    console.log('✅ Product added successfully!');
    console.log('Product ID:', result[0].insertId);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding product:', error);
    process.exit(1);
  }
}

seedProduct();
