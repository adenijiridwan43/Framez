import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getPosts = query({
  handler: async (ctx) => {
    const posts = await ctx.db
      .query("posts")
      .order("desc")
      .collect();
    
    return posts;
  },
});

export const getUserPosts = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const posts = await ctx.db
      .query("posts")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
    
    return posts;
  },
});

export const createPost = mutation({
  args: {
    userId: v.id("users"),
    username: v.string(),
    text: v.string(),
    imageUrl: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const postId = await ctx.db.insert("posts", {
      userId: args.userId,
      username: args.username,
      text: args.text,
      imageUrl: args.imageUrl,
      avatarUrl: args.avatarUrl,
      likes: 0,
      comments: 0,
      shares: 0,
      createdAt: Date.now(),
    });
    
    return postId;
  },
});

export const likePost = mutation({
  args: {
    userId: v.id("users"),
    postId: v.id("posts"),
  },
  handler: async (ctx, args) => {
    // Check if already liked
    const existingLike = await ctx.db
      .query("likes")
      .withIndex("by_user_post", (q) =>
        q.eq("userId", args.userId).eq("postId", args.postId)
      )
      .first();
    
    if (existingLike) {
      // Unlike
      await ctx.db.delete(existingLike._id);
      
      const post = await ctx.db.get(args.postId);
      if (post) {
        await ctx.db.patch(args.postId, {
          likes: Math.max(0, post.likes - 1),
        });
      }
    } else {
      // Like
      await ctx.db.insert("likes", {
        userId: args.userId,
        postId: args.postId,
        createdAt: Date.now(),
      });
      
      const post = await ctx.db.get(args.postId);
      if (post) {
        await ctx.db.patch(args.postId, {
          likes: post.likes + 1,
        });
      }
    }
  },
});