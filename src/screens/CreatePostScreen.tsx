import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { usePostsStore } from '../store/postsStore';
import { useAuthStore } from '../store/authStore';
import { GradientButton } from '../components/GradientButton';

interface CreatePostScreenProps {
  navigation: any;
}

function CreatePostScreen({ navigation }: CreatePostScreenProps) {
  const { colors } = useThemeStore();
  const { user } = useAuthStore();
  const { createPost } = usePostsStore();
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  
  const maxChars = 280;
  
  const pickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photos');
        return;
      }
      
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });
      
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };
  
  const handlePost = async () => {
    if (!text.trim()) {
      Alert.alert('Empty Post', 'Please write something to post');
      return;
    }
    
    if (!user) {
      Alert.alert('Error', 'Please log in to create a post');
      return;
    }
    
    try {
      setIsPosting(true);
      await createPost(text, image || undefined);
      
      setText('');
      setImage(null);
      navigation.navigate('Home');
    } catch (error) {
      console.error('Error creating post:', error);
      Alert.alert('Error', 'Failed to create post');
    } finally {
      setIsPosting(false);
    }
  };
  
  const charsRemaining = maxChars - text.length;
  const isOverLimit = charsRemaining < 0;
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>Create Post</Text>
          <View style={{ width: 28 }} />
        </View>
        
        <ScrollView style={styles.scrollView} keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            <View style={styles.userInfo}>
              <Image
                source={{ uri: user?.avatarUrl || 'https://via.placeholder.com/40' }}
                style={styles.avatar}
              />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="What's happening?"
                placeholderTextColor={colors.textSecondary}
                multiline
                value={text}
                onChangeText={setText}
                maxLength={maxChars}
                autoFocus
              />
            </View>
            
            {image && (
              <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeImage}
                  onPress={() => setImage(null)}
                >
                  <Ionicons name="close-circle" size={32} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
        
        <View style={styles.footer}>
          <TouchableOpacity 
            onPress={pickImage}
            style={[styles.imageButton, { backgroundColor: colors.card }]}
          >
            <Ionicons name="image" size={24} color={colors.primary} />
          </TouchableOpacity>
          
          <Text 
            style={[
              styles.charCount, 
              { 
                color: isOverLimit ? '#EF4444' : colors.textSecondary 
              }
            ]}
          >
            {charsRemaining}/{maxChars}
          </Text>
        </View>
        
        <GradientButton
          title={isPosting ? 'Posting...' : 'Post'}
          onPress={handlePost}
          disabled={isPosting || isOverLimit}
          style={styles.postButton}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 48,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  imageContainer: {
    marginTop: 16,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removeImage: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  imageButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  charCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  postButton: {
    margin: 16,
    marginTop: 0,
  },
});

export default CreatePostScreen;