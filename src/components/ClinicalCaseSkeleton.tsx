import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function ClinicalCaseSkeleton() {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <View style={styles.header}>
        <View
          style={[
            styles.title,
            { backgroundColor: colors.border },
          ]}
        />
        <View
          style={[
            styles.badge,
            { backgroundColor: colors.border },
          ]}
        />
      </View>

      <View
        style={[
          styles.line,
          { backgroundColor: colors.border },
        ]}
      />
      <View
        style={[
          styles.line,
          { backgroundColor: colors.border },
        ]}
      />
      <View
        style={[
          styles.lineSmall,
          { backgroundColor: colors.border },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    height: 18,
    width: '65%',
    borderRadius: 6,
  },
  badge: {
    height: 18,
    width: 60,
    borderRadius: 10,
  },
  line: {
    height: 14,
    width: '100%',
    borderRadius: 6,
    marginBottom: 8,
  },
  lineSmall: {
    height: 14,
    width: '80%',
    borderRadius: 6,
  },
});
