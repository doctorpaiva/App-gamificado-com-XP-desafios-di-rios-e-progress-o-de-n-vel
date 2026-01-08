import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

type Props = {
  title: string;
  description: string;
  route: string;
};

export default function TopicCard({
  title,
  description,
  route,
}: Props) {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={() => router.push(route)}
      style={[styles.card, { backgroundColor: colors.card }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: colors.text }]}>
        {description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    opacity: 0.8,
  },
});
