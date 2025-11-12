import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onLike: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
  const { colors } = useThemeStore();
  
  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString();
  };
  
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      {/* Header with user info */}
      <View style={styles.header}>
        <Image
          source={{ uri: post.avatarUrl || 'https://via.placeholder.com/40' }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={[styles.username, { color: colors.text }]}>
            {post.username}
          </Text>
          <Text style={[styles.time, { color: colors.textSecondary }]}>
            {formatTime(post.createdAt)}
          </Text>
        </View>
      </View>
      
      {/* Post text */}
      <Text style={[styles.text, { color: colors.text }]}>{post.text}</Text>
      
      {/* Post image if exists */}
      {post.imageUrl && (
        <Image 
          source={{ uri: post.imageUrl }} 
          style={styles.postImage}
          resizeMode="cover"
        />
      )}
      
      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={onLike}
          activeOpacity={0.7}
        >
          <Ionicons 
            name="heart-outline" 
            size={22} 
            color={colors.textSecondary} 
          />
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            {formatNumber(post.likes)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          activeOpacity={0.7}
        >
          <Ionicons 
            name="chatbubble-outline" 
            size={22} 
            color={colors.textSecondary} 
          />
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            {formatNumber(post.comments)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          activeOpacity={0.7}
        >
          <Ionicons 
            name="share-outline" 
            size={22} 
            color={colors.textSecondary} 
          />
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            {formatNumber(post.shares)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginBottom: 1,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2A2F4A',
  },
  userInfo: {
    marginLeft: 12,
    justifyContent: 'center',
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
  },
  time: {
    fontSize: 14,
    marginTop: 2,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#2A2F4A',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
  },
});