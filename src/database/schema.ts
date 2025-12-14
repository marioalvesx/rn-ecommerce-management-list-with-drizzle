import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const category = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
});

export const product = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: integer("category_id")
    .notNull()
    .references(() => category.id),
});

export type Category = typeof category.$inferSelect;
export type Product = typeof product.$inferInsert;
