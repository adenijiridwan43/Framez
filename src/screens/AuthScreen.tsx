import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import { GradientButton } from '../components/GradientButton';
import { ThemedInput } from '../components/ThemedInput';

function AuthScreen() {
  const { colors } = useThemeStore();
  const { login, signup, loading } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleAuth = async () => {
    if (loading) return;
    
    if (!email || !password || (!isLogin && !username)) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(username, email, password);
      }
    } catch (error: any) {
      Alert.alert('Error', error?.message || (isLogin ? 'Login failed' : 'Signup failed'));
    }
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.hexagonPattern} />
          
          <View style={styles.header}>
            <Text style={[styles.logo, { color: colors.text }]}>Framez</Text>
            <Text style={[styles.subtitle, { color: colors.text }]}>
              {isLogin ? 'Welcome Back' : 'Create Your Account'}
            </Text>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              Join the future of social media.
            </Text>
          </View>
          
          <View style={styles.form}>
            {!isLogin && (
              <ThemedInput
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                icon="person"
              />
            )}
            
            <ThemedInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              icon="mail"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <ThemedInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              icon="lock-closed"
              showPasswordToggle
            />
            
            <GradientButton
              title={loading ? 'Loading...' : (isLogin ? 'Log In' : 'Sign Up')}
              onPress={handleAuth}
              disabled={loading}
              style={styles.button}
            />
            
            <Text style={[styles.or, { color: colors.textSecondary }]}>OR</Text>
            
            <View style={styles.socialButtons}>
              <TouchableOpacity 
                style={[styles.socialButton, { borderColor: colors.border, backgroundColor: colors.card }]}
              >
                <Ionicons name="logo-google" size={24} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.socialButton, { borderColor: colors.border, backgroundColor: colors.card }]}
              >
                <Ionicons name="logo-apple" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={[styles.switch, { color: colors.textSecondary }]}>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <Text style={{ color: colors.primary }}>
                  {isLogin ? 'Sign Up' : 'Log In'}
                </Text>
              </Text>
            </TouchableOpacity>
            
            <Text style={[styles.terms, { color: colors.textSecondary }]}>
              By signing up, you agree to our{' '}
              <Text style={{ color: colors.primary }}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={{ color: colors.primary }}>Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
  },
  hexagonPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
  },
  form: {
    width: '100%',
  },
  button: {
    marginBottom: 24,
  },
  or: {
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 14,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 16,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switch: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 16,
  },
  terms: {
    textAlign: 'center',
    fontSize: 12,
    paddingHorizontal: 20,
  },
});

export default AuthScreen;