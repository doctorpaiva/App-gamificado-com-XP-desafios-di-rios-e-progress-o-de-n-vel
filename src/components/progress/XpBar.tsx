import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import { useTheme } from '@/theme/ThemeContext';


type Props = {
  xp: number;
  level: number;
};

/**
 * Fórmula simples e escalável:
 * nível 1 → 100 XP
 * nível 2 → 200 XP
 * nível 3 → 300 XP
 */
function getXpForNextLevel(level: number) {
  return level * 100;
}

export default function XpBar({ xp, level }: Props) {
  const { colors } = useTheme();

  const xpForNextLevel = getXpForNextLevel(level);
  const progress = Math.min(xp / xpForNextLevel, 1);

  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    animatedWidth.value = withTiming(progress, {
      duration: 800,
    });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value * 100}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.level, { color: colors.text }]}>
          Nível {level}
        </Text>
        <Text
          style={[
            styles.xp,
            { color: colors.text, opacity: 0.7 },
          ]}
        >
          {xp} / {xpForNextLevel} XP
        </Text>
      </View>

      <View
        style={[
          styles.barBackground,
          { backgroundColor: colors.border },
        ]}
      >
        <Animated.View
          style={[
            styles.barFill,
            { backgroundColor: colors.primary },
            animatedStyle,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  level: {
    fontSize: 16,
    fontWeight: '700',
  },
  xp: {
    fontSize: 14,
  },
  barBackground: {
    height: 14,
    borderRadius: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 8,
  },
});
