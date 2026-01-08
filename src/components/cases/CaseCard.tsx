import { Pressable, StyleSheet, Text } from 'react-native';
import { ClinicalCase } from '../../cases/cases.types';

type Props = {
  data: ClinicalCase;
  onPress: () => void;
};

export default function CaseCard({ data, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.specialty}>{data.specialty}</Text>
      <Text style={styles.xp}>+{data.xp} XP</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#020617',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700',
  },
  specialty: {
    color: '#94A3B8',
    marginTop: 4,
  },
  xp: {
    marginTop: 8,
    color: '#22D3EE',
    fontWeight: '700',
  },
});
