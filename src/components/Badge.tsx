import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  unlocked: boolean;
};

export default function Badge({ title, unlocked }: Props) {
  return (
    <View style={[styles.badge, unlocked ? styles.unlocked : styles.locked]}>
      <Text style={styles.text}>
        {unlocked ? '🏆 ' : '🔒 '}
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  unlocked: {
    backgroundColor: '#DCFCE7',
  },
  locked: {
    backgroundColor: '#E5E7EB',
  },
  text: {
    fontWeight: '600',
  },
});
