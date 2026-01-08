import { StyleSheet, Text, View } from 'react-native';

import { useProgress } from '@/context/ProgressContext';
import { useTheme } from '@/theme/ThemeContext';

export default function ProgressScreen() {
  const { xp, level, badges } = useProgress();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Progresso
      </Text>

      <View style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          Nível
        </Text>
        <Text style={[styles.value, { color: colors.primary }]}>
          {level}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          XP atual
        </Text>
        <Text style={[styles.value, { color: colors.primary }]}>
          {xp}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={[styles.label, { color: colors.text }]}>
          Conquistas
        </Text>

        {badges.length === 0 ? (
          <Text
            style={[
              styles.empty,
              { color: colors.text },
            ]}
          >
            Nenhuma conquista ainda
          </Text>
        ) : (
          badges.map(badge => (
            <Text
              key={badge}
              style={[
                styles.badge,
                { color: colors.text },
              ]}
            >
              🏆 {badge}
            </Text>
          ))
        )}
      </View>
    </View>
  );
}

/* =======================
   STYLES
======================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  card: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
  },
  value: {
    fontSize: 32,
    fontWeight: '700',
  },
  empty: {
    marginTop: 8,
    fontStyle: 'italic',
    opacity: 0.6, // 👈 substitui o textMuted
  },
  badge: {
    marginTop: 6,
    fontSize: 16,
  },
});
