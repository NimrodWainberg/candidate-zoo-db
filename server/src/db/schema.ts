import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Locations table
export const locations = sqliteTable("locations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  area: integer("area").notNull(),
});

// Animals table with foreign key
export const animals = sqliteTable("animals", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  age: integer("age").notNull(),
  color: text("color").notNull(),
  locationId: text("locationId")
    .notNull()
    .references(() => locations.id),
  extra: text("extra").notNull(),
});
