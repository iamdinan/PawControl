import { relations } from "drizzle-orm";
import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const speciesEnum = pgEnum("species", ["dog", "cat"]);
export const postStatusEnum = pgEnum("post_status", ["missing", "found"]);

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  petName: text("pet_name").notNull(),
  species: speciesEnum("species").notNull(),
  breed: text("breed"),
  description: text("description").notNull(),
  lastSeenLocation: text("last_seen_location").notNull(),
  lastSeenDate: timestamp("last_seen_date").notNull(),
  contactInfo: text("contact_info").notNull(),
  imageUrl: text("image_url").notNull(),
  imageFileId: text("image_file_id"),
  status: postStatusEnum("status").notNull().default("missing"),
  userId: text("user_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const comments = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  userId: text("user_id"),
  authorName: text("author_name").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const postsRelations = relations(posts, ({ many }) => ({
  comments: many(comments),
}));

export const commentsRelations = relations(comments, ({ one }) => ({
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id],
  }),
}));

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;
