import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme, colors } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      style={[styles.button, { backgroundColor: colors.card }]}
    >
      <Text style={{ color: colors.text }}>
        {isDark ? '🌙 Dark' : '☀️ Light'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
});
