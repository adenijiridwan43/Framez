import { create } from 'zustand';
import { api } from '../../convex/_generated/api';
import { ConvexReactClient } from 'convex/react';
import type { Id } from '../../convex/_generated/dataModel';
import { useAuthStore } from './authStore';
import { CONVEX_URL } from '../../env';

// ADD VALIDATION HERE
const convexUrl = CONVEX_URL;

if (!convexUrl) {
  throw new Error('EXPO_PUBLIC_CONVEX_URL is not defined. Please check your environment variables.');
}

const convex = new ConvexReactClient(convexUrl);

export interface Post {
  _id: Id<"posts">;
  userId: Id<"users">;
  username: string;
  text: string;
  imageUrl?: string;
  avatarUrl?: string;
  createdAt: number;
  likes: number;
  comments: number;
  shares: number;
}

interface PostsStore {
  posts: Post[];
  userPosts: Post[];
  loading: boolean;
  setLoading: (loading: boolean) => void;
  fetchPosts: () => Promise<void>;
  fetchUserPosts: (userId: Id<"users">) => Promise<void>;
  createPost: (text: string, imageUrl?: string) => Promise<void>;
  likePost: (userId: Id<"users">, postId: Id<"posts">) => Promise<void>;
}

export const usePostsStore = create<PostsStore>((set, get) => ({
  posts: [],
  userPosts: [],
  loading: false,

  setLoading: (loading) => set({ loading }),

  fetchPosts: async () => {
    set({ loading: true });
    try {
      const posts = await convex.query(api.posts.getPosts, {});
      set({ posts, loading: false });
    } catch (error) {
      console.error('Error fetching posts:', error);
      set({ loading: false });
    }
  },

  fetchUserPosts: async (userId: Id<"users">) => {
    set({ loading: true });
    try {
      const userPosts = await convex.query(api.posts.getUserPosts, { userId });
      set({ userPosts, loading: false });
    } catch (error) {
      console.error('Error fetching user posts:', error);
      set({ loading: false });
    }
  },

  createPost: async (text: string, imageUrl?: string) => {
    try {
      const user = useAuthStore.getState().user;
      
      if (!user) throw new Error('User not logged in');

      const postId = await convex.mutation(api.posts.createPost, {
        userId: user._id,
        username: user.username,
        text,
        imageUrl,
        avatarUrl: user.avatarUrl,
      });

      await get().fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  likePost: async (userId: Id<"users">, postId: Id<"posts">) => {
    try {
      await convex.mutation(api.posts.likePost, { userId, postId });
      
      set((state) => ({
        posts: state.posts.map((post) =>
          post._id === postId ? { ...post, likes: post.likes + 1 } : post
        ),
      }));
    } catch (error) {
      console.error('Error liking post:', error);
    }
  },
}));