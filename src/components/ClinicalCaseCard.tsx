import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type ClinicalCaseCardProps = {
  title: string;
  description: string;
  level?: 'Básico' | 'Intermediário' | 'Avançado';
  onPress?: () => void;
};

export default function ClinicalCaseCard({
  title,
  description,
  level = 'Básico',
  onPress,
}: ClinicalCaseCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: colors.card },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>

        <View
          style={[
            styles.badge,
            { backgroundColor: colors.primary },
          ]}
        >
          <Text style={styles.badgeText}>{level}</Text>
        </View>
      </View>

      <Text
        numberOfLines={3}
        style={[styles.description, { color: colors.text }]}
      >
        {description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    opacity: 0.9,
  },
});
