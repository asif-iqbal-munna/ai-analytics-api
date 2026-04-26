import {
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { customers } from "./customers";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "shipped",
  "delivered",
  "cancelled",
]);

export const orders = pgTable(
  "orders",
  {
    id: serial("id").primaryKey(),
    customerId: integer("customer_id")
      .references(() => customers.id)
      .notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    region: varchar("region", { length: 100 }).notNull(),
    status: orderStatusEnum("status").notNull().default("pending"),
    cancelReason: text("cancel_reason"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    ordersCreatedAtIdx: index("orders_created_at_idx").on(table.createdAt),
    ordersStatusIdx: index("orders_status_idx").on(table.status),
    ordersCustomerIdIdx: index("orders_customer_id_idx").on(table.customerId),
    ordersAmountIdx: index("orders_amount_idx").on(table.amount),
    ordersRegionIdx: index("orders_region_idx").on(table.region),
  }),
);
