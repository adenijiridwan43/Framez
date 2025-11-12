import React, { useEffect } from 'react';
import { View, FlatList, RefreshControl, ActivityIndicator, StyleSheet } from 'react-native';
import { usePostsStore } from '../store/postsStore';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { PostCard } from '../components/PostCard';
import type { Id } from '../../convex/_generated/dataModel';

const HomeScreen = () => {
  const { colors } = useThemeStore();
  const { posts, loading, fetchPosts, likePost } = usePostsStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLike = (postId: Id<"posts">) => {
    if (!user?._id) {
      console.warn('User not logged in');
      return;
    }
    likePost(user._id, postId);
  };

  const renderItem = ({ item }: any) => (
    <PostCard post={item} onLike={() => handleLike(item._id)} />
  );

  if (loading && posts.length === 0) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl 
            refreshing={loading} 
            onRefresh={fetchPosts}
            tintColor={colors.primary}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;