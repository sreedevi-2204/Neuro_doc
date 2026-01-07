import {
  integer,
  pgTable,
  varchar,
  text,
  json,
  serial,
} from "drizzle-orm/pg-core";

// Users Table
export const usersTable = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  credits: integer("credits"),
});

// Session Chat Table
export const SessionChatTable = pgTable("sessionChatTable", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sessionId: varchar("sessionId", { length: 255 }).notNull(),
  notes: text("notes"),
  selectedDoctor: json("selectedDoctor"),
  conversation: json("conversation"),
  report: json("report"),
  createdBy: varchar("createdBy", { length: 255 }).references(() => usersTable.email),
  createdOn: varchar("createdOn", { length: 255 }),
});
