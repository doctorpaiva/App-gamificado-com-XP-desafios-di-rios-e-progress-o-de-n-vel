import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Badge from '../components/Badge';
import { useProgress } from '../context/ProgressContext';

export default function ProgressScreen() {
  const { xp, level, badges } = useProgress();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Progresso</Text>

      <Text style={styles.info}>Nível: {level}</Text>
      <Text style={styles.info}>XP: {xp}</Text>

      <Text style={styles.subtitle}>Badges</Text>

      {badges.map(badge => (
        <Badge
          key={badge.id}
          title={badge.title}
          unlocked={badge.unlocked}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    marginBottom: 6,
  },
  subtitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
  },
});
