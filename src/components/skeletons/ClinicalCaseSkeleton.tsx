import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import SkeletonBox from './SkeletonBox';

export default function ClinicalCaseSkeleton() {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <View style={styles.header}>
        <SkeletonBox width="65%" height={18} />
        <SkeletonBox width={60} height={18} radius={10} />
      </View>

      <SkeletonBox style={styles.line} />
      <SkeletonBox style={styles.line} />
      <SkeletonBox width="80%" />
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
  line: {
    marginBottom: 8,
  },
});
