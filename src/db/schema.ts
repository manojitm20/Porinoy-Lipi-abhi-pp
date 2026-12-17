import { boolean, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const rsvps = pgTable('rsvps', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  contact: text('contact'),
  attending: text('attending').notNull(),
  events: text('events').notNull(), // JSON string or comma-separated list
  guests: integer('guests').default(1),
  submittedAt: text('submitted_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const wishes = pgTable('wishes', {
  id: serial('id').primaryKey(),
  author: text('author').notNull(),
  message: text('message').notNull(),
  accent: text('accent').default('primary'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const customAssets = pgTable('custom_assets', {
  id: serial('id').primaryKey(),
  assetKey: text('asset_key').notNull().unique(),
  mimeType: text('mime_type').notNull().default('image/png'),
  imageBase64: text('image_base64').notNull(),
  bgRemoved: boolean('bg_removed').notNull().default(true),
  bgMode: text('bg_mode').notNull().default('edge-flood'),
  tolerance: integer('tolerance').notNull().default(32),
  animationPreset: text('animation_preset').notNull().default('none'),
  version: integer('version').notNull().default(1),
  updatedBy: text('updated_by').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const adminAccounts = pgTable('admin_accounts', {
  id: serial('id').primaryKey(),
  adminId: text('admin_id').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const storyItems = pgTable('story_items', {
  id: serial('id').primaryKey(),
  storyKey: text('story_key').notNull().unique(),
  chapter: text('chapter').notNull().default('early'),
  image: text('image').notNull(),
  alt: text('alt').notNull(),
  tiltClass: text('tilt_class').notNull().default('-rotate-2'),
  pinColorClass: text('pin_color_class').notNull().default('bg-light-secondary'),
  metaBn: text('meta_bn').notNull(),
  metaEn: text('meta_en').notNull(),
  titleBn: text('title_bn').notNull(),
  titleEn: text('title_en').notNull(),
  descBn: text('desc_bn').notNull(),
  descEn: text('desc_en').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
