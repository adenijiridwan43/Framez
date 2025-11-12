export interface User {
  _id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  createdAt: number;
}

export interface Post {
  _id: string;
  userId: string;
  username: string;
  avatarUrl?: string;
  text: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: number;
}

export interface Theme {
  isDark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    primary: string;
    border: string;
  };
}