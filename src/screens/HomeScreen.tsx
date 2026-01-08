import { Button, Text, View } from 'react-native';
import { useProgress } from '../context/ProgressContext';

export default function HomeScreen() {
  const { progress, gainXp } = useProgress();

  if (!progress) return <Text>Carregando...</Text>;

  return (
    <View style={{ padding: 24 }}>
      <Text>👤 Avatar: {progress.avatar}</Text>
      <Text>⭐ Level: {progress.level}</Text>
      <Text>🔥 XP: {progress.xp}</Text>

      <Button
        title="Completar caso clínico"
        onPress={() => gainXp('case_completed')}
      />
    </View>
  );
}
