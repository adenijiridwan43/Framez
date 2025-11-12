import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    username: v.string(),
    email: v.string(),
    passwordHash: v.string(),
    avatarUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_email", ["email"]),
  
  posts: defineTable({
    userId: v.id("users"),
    username: v.string(),
    avatarUrl: v.optional(v.string()),
    text: v.string(),
    imageUrl: v.optional(v.string()),
    likes: v.number(),
    comments: v.number(),
    shares: v.number(),
    createdAt: v.number(),
  }).index("by_user", ["userId"])
    .index("by_created", ["createdAt"]),
  
  likes: defineTable({
    userId: v.id("users"),
    postId: v.id("posts"),
    createdAt: v.number(),
  }).index("by_user_post", ["userId", "postId"]),
});