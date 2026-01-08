import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../theme/ThemeContext';

type Props = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
};

export default function StepCard({
  title,
  subtitle,
  onPress,
}: Props) {
  const { colors } = useTheme();

  return (
    <Animated.View entering={FadeInUp.duration(400)}>
      <Pressable
        onPress={onPress}
        style={[styles.card, { backgroundColor: colors.card }]}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>

        {subtitle && (
          <Text style={[styles.subtitle, { color: colors.text }]}>
            {subtitle}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    opacity: 0.8,
  },
});
