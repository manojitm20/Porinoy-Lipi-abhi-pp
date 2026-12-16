import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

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
