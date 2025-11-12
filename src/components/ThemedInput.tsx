import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  KeyboardTypeOptions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/themeStore';

export interface ThemedInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  icon?: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  style?: object;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
}

export function ThemedInput({
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry = false,
  showPasswordToggle = false,
  keyboardType,
  autoCapitalize = 'none',
  style,
  multiline = false,
  numberOfLines,
  maxLength,
}: ThemedInputProps) {
  const { colors } = useThemeStore();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.card, borderColor: colors.border },
        multiline && styles.multilineContainer,
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color={colors.textSecondary}
          style={styles.icon}
        />
      )}
      <TextInput
        style={[
          styles.input,
          { color: colors.text },
          multiline && styles.multilineInput,
        ]}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry && !isPasswordVisible}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        numberOfLines={numberOfLines}
        maxLength={maxLength}
      />
      {showPasswordToggle && secureTextEntry && (
        <TouchableOpacity onPress={togglePasswordVisibility} style={styles.eyeIcon}>
          <Ionicons
            name={isPasswordVisible ? 'eye-off' : 'eye'}
            size={20}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    minHeight: 56,
  },
  multilineContainer: {
    minHeight: 100,
    alignItems: 'flex-start',
    paddingTop: 16,
    paddingBottom: 16,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  multilineInput: {
    textAlignVertical: 'top',
  },
  eyeIcon: {
    padding: 4,
  },
});