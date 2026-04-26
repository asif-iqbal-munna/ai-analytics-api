import {
  index,
  integer,
  numeric,
  pgTable,
  serial,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { categories } from "./categories";

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    sku: varchar("sku", { length: 100 }).notNull().unique(),
    price: numeric("price", { precision: 12, scale: 2 }).notNull(),
    categoryId: integer("category_id")
      .references(() => categories.id)
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    productsNameIdx: index("products_name_idx").on(table.name),
    productsSkuIdx: index("products_sku_idx").on(table.sku),
    productsCategoryIdIdx: index("products_category_id_idx").on(
      table.categoryId,
    ),
    productsPriceIdx: index("products_price_idx").on(table.price),
  }),
);
