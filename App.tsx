import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useThemeStore } from './src/store/themeStore';

// Initialize Convex client
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

export default function App() {
  const { isDark } = useThemeStore();
  
  return (
    <ConvexProvider client={convex}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </ConvexProvider>
  );
}