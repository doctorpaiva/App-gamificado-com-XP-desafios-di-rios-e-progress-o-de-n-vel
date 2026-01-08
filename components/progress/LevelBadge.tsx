import { StyleSheet, Text, View } from 'react-native';
import { useGamification } from '../../app/context/GamificationContext';

export default function LevelBadge() {
  const { level } = useGamification();

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>Nível {level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
});
