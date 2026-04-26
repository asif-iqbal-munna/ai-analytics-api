import "dotenv/config";
import { sql } from "drizzle-orm";
import { faker } from "@faker-js/faker";
import { db } from "./index";

const TOTAL_CUSTOMERS = 10_000;
const TOTAL_PRODUCTS = 1_000;
const TOTAL_CATEGORIES = 50;
const TOTAL_ORDERS = 1_000_000;
const TOTAL_REVIEWS = 50_000;
const BATCH_SIZE = 10_000;

const categoryNames = [
  "Electronics",
  "Computers",
  "Mobile Devices",
  "Accessories",
  "Home & Living",
  "Furniture",
  "Home Decor",
  "Kitchen",
  "Appliances",
  "Fashion",
  "Men's Fashion",
  "Women's Fashion",
  "Kids & Baby",
  "Footwear",
  "Beauty & Personal Care",
  "Health & Wellness",
  "Food & Grocery",
  "Beverages",
  "Sports & Fitness",
  "Outdoor & Recreation",
  "Automotive",
  "Motorcycles & Bikes",
  "Pet Supplies",
  "Books",
  "Stationery",
  "Office Supplies",
  "Gaming",
  "Toys & Games",
  "Travel & Luggage",
  "Jewelry & Accessories",
  "Watches",
  "Music & Instruments",
  "Movies & Entertainment",
  "Garden & Outdoor",
  "Tools & Hardware",
  "Construction & Industrial",
  "Safety & Security",
  "Baby Care",
  "Cleaning & Household",
  "Storage & Organization",
  "Arts & Crafts",
  "Party Supplies",
  "Seasonal Products",
  "Luxury Goods",
  "Eco-Friendly Products",
  "Digital Products",
  "Software",
  "Subscriptions",
  "Services",
  "Miscellaneous",
];

const ORDER_STATUSES = [
  "pending",
  "paid",
  "shipped",
  "delivered",
  "cancelled",
] as const;

const CANCEL_REASONS = [
  "Customer changed mind",
  "Payment failed",
  "Delayed delivery",
  "Product not as described",
  "Product arrived damaged",
  "Product arrived late",
  "Product arrived not as described",
  "Other",
];

const REGIONS = [
  "Dhaka",
  "Chattogram",
  "Khulna",
  "Rajshahi",
  "Sylhet",
] as const;

function randomDate(): Date {
  const start = new Date("2025-01-01").getTime();
  const end = new Date("2026-12-31").getTime();
  return new Date(start + Math.random() * (end - start));
}

function seasonalMultiplier(date: Date): number {
  const month = date.getMonth();
  if (month === 10 || month === 11) return 1.5;
  if (month === 5 || month === 6) return 1.2;
  return 1;
}

function randomSku(): string {
  return `SKU-${faker.string.alphanumeric({ casing: "upper", length: 10 })}`;
}

function toIsoDateTime(value: Date): string {
  return value.toISOString();
}

async function truncateAll(): Promise<void> {
  console.log("Truncating tables...");
  await db.execute(sql`
    TRUNCATE TABLE reviews, orders, products, categories, customers RESTART IDENTITY CASCADE
  `);
}

async function generateCustomers(): Promise<void> {
  console.log("Generating customers...");
  const values = [];

  for (let i = 0; i < TOTAL_CUSTOMERS; i++) {
    const createdAt = faker.date.past();
    const updatedAt = faker.date.between({ from: createdAt, to: new Date() });

    values.push(sql`(
      ${faker.person.fullName()},
      ${faker.internet.email().replace("@", `+${i}@`)},
      ${faker.helpers.arrayElement(REGIONS)},
      ${toIsoDateTime(createdAt)},
      ${toIsoDateTime(updatedAt)},
      ${null}
    )`);
  }

  await db.execute(sql`
    INSERT INTO customers (name, email, region, created_at, updated_at, metadata)
    VALUES ${sql.join(values, sql`, `)}
  `);
}

async function generateCategories(): Promise<void> {
  console.log("Generating categories...");
  const values = categoryNames.map((name) => sql`(${name})`);

  await db.execute(sql`
    INSERT INTO categories (name)
    VALUES ${sql.join(values, sql`, `)}
  `);
}

async function generateProducts(): Promise<void> {
  console.log("Generating products...");
  const values = [];

  for (let i = 0; i < TOTAL_PRODUCTS; i++) {
    values.push(sql`(
      ${faker.commerce.productName()},
      ${randomSku()},
      ${faker.number.float({ min: 5, max: 500, fractionDigits: 2 })},
      ${faker.number.int({ min: 1, max: TOTAL_CATEGORIES })}
    )`);
  }

  await db.execute(sql`
    INSERT INTO products (name, sku, price, category_id)
    VALUES ${sql.join(values, sql`, `)}
  `);
}

async function generateOrders(): Promise<void> {
  console.log("Generating orders...");
  let inserted = 0;

  while (inserted < TOTAL_ORDERS) {
    const currentBatch = Math.min(BATCH_SIZE, TOTAL_ORDERS - inserted);
    const values = [];

    for (let i = 0; i < currentBatch; i++) {
      const date = randomDate();
      const status = faker.helpers.arrayElement(ORDER_STATUSES);
      const amount =
        faker.number.float({ min: 20, max: 500, fractionDigits: 2 }) *
        seasonalMultiplier(date);

      values.push(sql`(
        ${faker.number.int({ min: 1, max: TOTAL_CUSTOMERS })},
        ${amount.toFixed(2)},
        ${faker.helpers.arrayElement(REGIONS)},
        ${status},
        ${
          status === "cancelled"
            ? faker.helpers.arrayElement(CANCEL_REASONS)
            : null
        },
        ${toIsoDateTime(date)}
      )`);
    }

    await db.execute(sql`
      INSERT INTO orders (
        customer_id,
        amount,
        region,
        status,
        cancel_reason,
        created_at
      )
      VALUES ${sql.join(values, sql`, `)}
    `);

    inserted += currentBatch;
    console.log(`Orders inserted: ${inserted}`);
  }
}

async function generateReviews(): Promise<void> {
  console.log("Generating reviews...");
  let inserted = 0;

  while (inserted < TOTAL_REVIEWS) {
    const currentBatch = Math.min(BATCH_SIZE, TOTAL_REVIEWS - inserted);
    const values = [];

    for (let i = 0; i < currentBatch; i++) {
      values.push(sql`(
        ${faker.number.int({ min: 1, max: TOTAL_CUSTOMERS })},
        ${faker.number.int({ min: 1, max: TOTAL_PRODUCTS })},
        ${faker.number.int({ min: 1, max: 5 })},
        ${faker.lorem.sentence()},
        ${toIsoDateTime(faker.date.recent())}
      )`);
    }

    await db.execute(sql`
      INSERT INTO reviews (
        customer_id,
        product_id,
        rating,
        comment,
        created_at
      )
      VALUES ${sql.join(values, sql`, `)}
    `);

    inserted += currentBatch;
    console.log(`Reviews inserted: ${inserted}`);
  }
}

async function seed(): Promise<void> {
  console.time("Total seeding time");

  await truncateAll();
  await generateCustomers();
  await generateCategories();
  await generateProducts();
  await generateOrders();
  await generateReviews();

  console.timeEnd("Total seeding time");
  console.log("Seeding complete");
  process.exit(0);
}

seed().catch((error: unknown) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
