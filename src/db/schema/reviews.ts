import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { customers } from "./customers";
import { products } from "./products";

export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    customerId: integer("customer_id")
      .references(() => customers.id)
      .notNull(),
    productId: integer("product_id")
      .references(() => products.id)
      .notNull(),
    rating: integer("rating").notNull(),
    comment: text("comment"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    reviewsCustomerIdIdx: index("reviews_customer_id_idx").on(table.customerId),
    reviewsProductIdIdx: index("reviews_product_id_idx").on(table.productId),
    reviewsRatingIdx: index("reviews_rating_idx").on(table.rating),
  }),
);
