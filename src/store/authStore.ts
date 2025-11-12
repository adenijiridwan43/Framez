import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { ConvexReactClient } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { CONVEX_URL } from '../../env';

// ADD VALIDATION HERE
const convexUrl = CONVEX_URL;

if (!convexUrl) {
  throw new Error('EXPO_PUBLIC_CONVEX_URL is not defined. Please check your environment variables.');
}

const convex = new ConvexReactClient(convexUrl);

export interface User {
  _id: Id<"users">;
  _creationTime: number;
  avatarUrl?: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: number;
}

interface AuthStore {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  loadUser: () => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: false,

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  loadUser: async () => {
    try {
      const storedUser = await SecureStore.getItemAsync('user');
      if (storedUser) {
        set({ user: JSON.parse(storedUser) });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  },

  signup: async (username: string, email: string, password: string) => {
    set({ loading: true });
    try {
      const user = await convex.mutation(api.users.signup, {
        username,
        email,
        password,
      });

      if (!user) throw new Error('User creation failed');
      
      await SecureStore.setItemAsync('user', JSON.stringify(user));
      set({ user, loading: false });
    } catch (error) {
      set({ loading: false });
      console.error('Signup error:', error);
      throw error;
    }
  },

  login: async (email: string, password: string) => {
    set({ loading: true });
    try {
      const user = await convex.mutation(api.users.login, { email, password });

      if (!user) throw new Error('Login failed');
      
      await SecureStore.setItemAsync('user', JSON.stringify(user));
      set({ user, loading: false });
    } catch (error) {
      set({ loading: false });
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: async () => {
    try {
      await SecureStore.deleteItemAsync('user');
      set({ user: null });
    } catch (error) {
      console.error('Logout error:', error);
    }
  },
}));