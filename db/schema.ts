import { index, integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const libraryResources = sqliteTable("library_resources", {
  id: text().primaryKey(),
  objectKey: text("object_key").notNull(),
  name: text().notNull(),
  title: text().notNull(),
  description: text().notNull().default(""),
  course: text().notNull().default(""),
  section: text().notNull().default("courses"),
  audienceLanguage: text("audience_language").notNull().default("both"),
  size: integer().notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
  status: text().notNull().default("published"),
  version: integer().notNull().default(1),
  revision: integer().notNull().default(1),
}, (t) => [index("library_resources_status_date").on(t.status, t.createdAt)]);

export const libraryRevisions = sqliteTable("library_revisions", {
  resourceId: text("resource_id").notNull().references(() => libraryResources.id),
  revision: integer().notNull(),
  objectKey: text("object_key").notNull(),
  name: text().notNull(),
  size: integer().notNull(),
  createdAt: text("created_at").notNull(),
}, (t) => [primaryKey({columns:[t.resourceId,t.revision]})]);

export const libraryAnnouncements = sqliteTable("library_announcements", {
  id: text().primaryKey(),
  titleFr: text("title_fr").notNull(),
  bodyFr: text("body_fr").notNull(),
  titleAr: text("title_ar").notNull().default(""),
  bodyAr: text("body_ar").notNull().default(""),
  status: text().notNull().default("published"),
  updatedAt: text("updated_at").notNull(),
}, (t) => [index("library_announcements_status_date").on(t.status,t.updatedAt)]);

export const portfolioAdminSessions = sqliteTable("portfolio_admin_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  userId: text("user_id").notNull(),
  email: text().notNull(),
  expiresAt: integer("expires_at").notNull(),
}, (t) => [index("portfolio_admin_session_expiry").on(t.expiresAt)]);

export const portfolioAdminRate = sqliteTable("portfolio_admin_rate", {
  rateKey: text("rate_key").primaryKey(),
  windowUntil: integer("window_until").notNull(),
  attempts: integer().notNull(),
});

// Keep only the identifiers of permanently deleted items so stale forms and
// imports cannot recreate them. No titles, text, or file metadata is retained.
export const libraryDeletedItems = sqliteTable("library_deleted_items", {
  kind: text().notNull(),
  itemId: text("item_id").notNull(),
}, (t) => [primaryKey({columns:[t.kind,t.itemId]})]);
