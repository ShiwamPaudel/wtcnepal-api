import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`)
};

const publishing = {
  rank: integer("rank").notNull().default(0),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  ...timestamps
};

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  ...timestamps
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull().default(""),
  overview: text("overview").notNull().default(""),
  features: text("features").notNull().default(""),
  specifications: text("specifications").notNull().default(""),
  youtubeVideoLink: text("youtube_video_link").notNull().default(""),
  selectProductCategory: text("select_product_category").notNull().default(""),
  chooseProductSubCategory: text("choose_product_sub_category").notNull().default(""),
  brandTitle: text("brand_title").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  brochureUrl: text("brochure_url").notNull().default(""),
  ...publishing
});

export const productCategories = sqliteTable("product_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull().default(""),
  salectCategory: text("salect_category").notNull().default(""),
  position: text("position").notNull().default(""),
  brandName: text("brand_name").notNull().default(""),
  brandName2: text("brand_name2").notNull().default(""),
  ...publishing
});

export const newsEvents = sqliteTable("news_events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull().default(""),
  description: text("description").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  date: text("date").notNull().default(""),
  time: text("time").notNull().default(""),
  ...publishing
});

export const genericSections = sqliteTable("generic_sections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  type: text("type").notNull(),
  title: text("title").notNull().default(""),
  description: text("description").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  address: text("address").notNull().default(""),
  name: text("name").notNull().default(""),
  position: text("position").notNull().default(""),
  companyName: text("company_name").notNull().default(""),
  details: text("details").notNull().default(""),
  youtubeUrl: text("youtube_url").notNull().default(""),
  twitterUrl: text("twitter_url").notNull().default(""),
  tiktokUrl: text("tiktok_url").notNull().default(""),
  facebookUrl: text("facebook_url").notNull().default(""),
  instagramUrl: text("instagram_url").notNull().default(""),
  url: text("url").notNull().default(""),
  link: text("link").notNull().default(""),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  ...publishing
});

export const faqs = sqliteTable("faqs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  question: text("question").notNull().default(""),
  answer: text("answer").notNull().default(""),
  ...publishing
});

export const contactSubmissions = sqliteTable("contact_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull().default(""),
  email: text("email").notNull().default(""),
  message: text("message").notNull().default(""),
  ...timestamps
});

export const emailCollections = sqliteTable("email_collections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default(""),
  email: text("email").notNull().default(""),
  mobile: text("mobile").notNull().default(""),
  companyName: text("company_name").notNull().default(""),
  message: text("message").notNull().default(""),
  ...timestamps
});

export const careerApplications = sqliteTable("career_applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default(""),
  email: text("email").notNull().default(""),
  mobile: text("mobile").notNull().default(""),
  message: text("message").notNull().default(""),
  jobPosition: text("job_position").notNull().default(""),
  resumeUrl: text("resume_url").notNull().default(""),
  resumeFilename: text("resume_filename").notNull().default(""),
  resumeMimeType: text("resume_mime_type").notNull().default(""),
  resumeSize: integer("resume_size").notNull().default(0),
  rank: integer("rank").notNull().default(0),
  ...timestamps
});

export type Product = typeof products.$inferSelect;
export type ProductCategory = typeof productCategories.$inferSelect;
export type NewsEvent = typeof newsEvents.$inferSelect;
export type GenericSection = typeof genericSections.$inferSelect;
export type Faq = typeof faqs.$inferSelect;
