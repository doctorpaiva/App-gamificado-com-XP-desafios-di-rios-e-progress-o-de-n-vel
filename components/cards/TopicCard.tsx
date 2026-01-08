import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import COLORS from '../../app/constants/colors';

type Props = {
  title: string;
  description: string;
  route: string;
};

export default function TopicCard({ title, description, route }: Props) {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push(route)}>
      <Animated.View entering={FadeInUp.duration(400)} style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.muted,
  },
});
