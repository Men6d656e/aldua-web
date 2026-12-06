export * from "./auth-schema";

import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  decimal,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { user } from "./auth-schema";

export const societies = pgTable("societies", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  city: text("city").notNull().default("Faisalabad"),
  description: text("description"),
  coverImage: text("cover_image"),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const properties = pgTable("properties", {
  id: uuid("id").defaultRandom().primaryKey(),
  societyId: uuid("society_id").references(() => societies.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  type: text("type").notNull().default("Plot"), // House/Plot/Shop/Office/Flat
  status: text("status").notNull().default("available"), // available/booking/sold
  marla: decimal("marla", { precision: 6, scale: 2 }).notNull(),
  price: integer("price").notNull(), // PKR
  pricePerMarla: integer("price_per_marla"),
  description: text("description"),
  corner: boolean("corner").default(false).notNull(),
  parkFacing: boolean("park_facing").default(false).notNull(),
  possession: text("possession"), // ready/under-construction
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  featuredOrder: integer("featured_order").default(0).notNull(),
  deletedAt: timestamp("deleted_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const propertyImages = pgTable("property_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  propertyId: uuid("property_id").references(() => properties.id, { onDelete: "cascade" }).notNull(),
  url: text("url").notNull(),
  alt: text("alt"),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const metrics = pgTable("metrics", {
  id: uuid("id").defaultRandom().primaryKey(),
  label: text("label").notNull(),
  value: text("value").notNull(),
  suffix: text("suffix"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: text("key").notNull().unique().default("main"),
  whatsapp: text("whatsapp").notNull().default("923000000000"),
  phone: text("phone").notNull().default("+92 300 0000000"),
  email: text("email").notNull().default("hello@alduaproperties.com"),
  address: text("address").notNull().default("Faisalabad, Punjab, Pakistan"),
  hours: text("hours").notNull().default("Mon–Sat, 10:00–20:00"),
  facebook: text("facebook"),
  instagram: text("instagram"),
  youtube: text("youtube"),
  mapUrl: text("map_url"),
  heroTitle: text("hero_title").notNull().default("Plots in Shafi Villas, from 3 to 10 marla."),
  heroSubline: text("hero_subline").notNull().default("See the plot, the price, and the papers before you decide. We help with the visit and the transfer."),
  heroImage: text("hero_image"),
  ownerName: text("owner_name").notNull().default("ALDUA Owner"),
  ownerTitle: text("owner_title").notNull().default("Founder"),
  ownerQuote: text("owner_quote").notNull().default("We show you the plot, the papers, and the price before you decide."),
  ownerPhoto: text("owner_photo"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// relations
export const societiesRelations = relations(societies, ({ many }) => ({
  properties: many(properties),
}));

export const propertiesRelations = relations(properties, ({ one, many }) => ({
  society: one(societies, { fields: [properties.societyId], references: [societies.id] }),
  images: many(propertyImages),
}));

export const propertyImagesRelations = relations(propertyImages, ({ one }) => ({
  property: one(properties, { fields: [propertyImages.propertyId], references: [properties.id] }),
}));