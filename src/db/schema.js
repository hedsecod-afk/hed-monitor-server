import { pgTable, serial, text, varchar, timestamp, pgEnum } from 'drizzle-orm/pg-core';

export const statusEnum = pgEnum('target_status', ['Not Started', 'In Progress', 'Completed']);
export const priorityEnum = pgEnum('target_priority', ['High', 'Medium', 'Low']);

export const sections = pgTable('sections', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const targets = pgTable('targets', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  detail: text('detail'),
  section: varchar('section', { length: 255 }).notNull(),
  deadline: varchar('deadline', { length: 10 }),
  priority: priorityEnum('priority').default('Medium').notNull(),
  status: statusEnum('status').default('Not Started').notNull(),
  remarks: text('remarks'),
  assignedDate: varchar('assigned_date', { length: 10 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});