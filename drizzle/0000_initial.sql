CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `email` text NOT NULL,
  `password_hash` text NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `admin_users_email_unique` ON `admin_users` (`email`);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `products` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `title` text DEFAULT '' NOT NULL,
  `overview` text DEFAULT '' NOT NULL,
  `features` text DEFAULT '' NOT NULL,
  `specifications` text DEFAULT '' NOT NULL,
  `youtube_video_link` text DEFAULT '' NOT NULL,
  `select_product_category` text DEFAULT '' NOT NULL,
  `choose_product_sub_category` text DEFAULT '' NOT NULL,
  `brand_title` text DEFAULT '' NOT NULL,
  `image_url` text DEFAULT '' NOT NULL,
  `brochure_url` text DEFAULT '' NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 1 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `product_categories` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `title` text DEFAULT '' NOT NULL,
  `salect_category` text DEFAULT '' NOT NULL,
  `position` text DEFAULT '' NOT NULL,
  `brand_name` text DEFAULT '' NOT NULL,
  `brand_name2` text DEFAULT '' NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 1 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `news_events` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `title` text DEFAULT '' NOT NULL,
  `description` text DEFAULT '' NOT NULL,
  `image_url` text DEFAULT '' NOT NULL,
  `date` text DEFAULT '' NOT NULL,
  `time` text DEFAULT '' NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 1 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `generic_sections` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `type` text NOT NULL,
  `title` text DEFAULT '' NOT NULL,
  `description` text DEFAULT '' NOT NULL,
  `image_url` text DEFAULT '' NOT NULL,
  `phone` text DEFAULT '' NOT NULL,
  `email` text DEFAULT '' NOT NULL,
  `address` text DEFAULT '' NOT NULL,
  `name` text DEFAULT '' NOT NULL,
  `position` text DEFAULT '' NOT NULL,
  `company_name` text DEFAULT '' NOT NULL,
  `details` text DEFAULT '' NOT NULL,
  `youtube_url` text DEFAULT '' NOT NULL,
  `twitter_url` text DEFAULT '' NOT NULL,
  `tiktok_url` text DEFAULT '' NOT NULL,
  `facebook_url` text DEFAULT '' NOT NULL,
  `instagram_url` text DEFAULT '' NOT NULL,
  `url` text DEFAULT '' NOT NULL,
  `link` text DEFAULT '' NOT NULL,
  `is_active` integer DEFAULT 1 NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 1 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `faqs` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `question` text DEFAULT '' NOT NULL,
  `answer` text DEFAULT '' NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 1 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `full_name` text DEFAULT '' NOT NULL,
  `email` text DEFAULT '' NOT NULL,
  `message` text DEFAULT '' NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `email_collections` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `name` text DEFAULT '' NOT NULL,
  `email` text DEFAULT '' NOT NULL,
  `mobile` text DEFAULT '' NOT NULL,
  `company_name` text DEFAULT '' NOT NULL,
  `message` text DEFAULT '' NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `career_applications` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `name` text DEFAULT '' NOT NULL,
  `email` text DEFAULT '' NOT NULL,
  `mobile` text DEFAULT '' NOT NULL,
  `message` text DEFAULT '' NOT NULL,
  `job_position` text DEFAULT '' NOT NULL,
  `resume_url` text DEFAULT '' NOT NULL,
  `resume_filename` text DEFAULT '' NOT NULL,
  `resume_mime_type` text DEFAULT '' NOT NULL,
  `resume_size` integer DEFAULT 0 NOT NULL,
  `rank` integer DEFAULT 0 NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
