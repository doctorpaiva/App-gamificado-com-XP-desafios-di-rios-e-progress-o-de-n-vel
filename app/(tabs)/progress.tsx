import { useProgress } from '@/context/ProgressContext';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AnimatedHeader from '../../components/AnimatedHeader';

export default function ProgressScreen() {
  const { xp, level, badges } = useProgress();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AnimatedHeader
        title="Progresso"
        subtitle="Sua evolução acadêmica"
      />

      <View style={styles.card}>
        <Text style={styles.label}>Nível atual</Text>
        <Text style={styles.value}>Nível {level}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Experiência</Text>
        <Text style={styles.value}>{xp} XP</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Badges</Text>
        <Text style={styles.value}>{badges.length}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  card: {
    backgroundColor: '#020617',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
  },
  label: {
    color: '#94A3B8',
    fontSize: 14,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
  },
});
