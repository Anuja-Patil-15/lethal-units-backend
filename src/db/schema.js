import { pgTable, serial, varchar, text, integer, timestamp, boolean } from 'drizzle-orm/pg-core';

export const textures = pgTable('textures', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  slug: varchar('slug', { length: 120 }).notNull().unique(),
  img: text('img').notNull(),
  description: text('description'),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const collections = pgTable('collections', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  slug: varchar('slug', { length: 120 }).notNull().unique(),
  description: text('description'),
  img: text('img'),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  slug: varchar('slug', { length: 200 }).notNull().unique(),
  description: text('description'),
  priceCents: integer('price_cents').notNull().default(0),
  img: text('img'),
  textureId: integer('texture_id').references(() => textures.id),
  collectionId: integer('collection_id').references(() => collections.id),
  inStock: boolean('in_stock').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

export const quizSubmissions = pgTable('quiz_submissions', {
  id: serial('id').primaryKey(),
  answers: text('answers').notNull(), // JSON-encoded array of answers
  resultCollection: varchar('result_collection', { length: 120 }),
  email: varchar('email', { length: 200 }),
  createdAt: timestamp('created_at').defaultNow(),
});
