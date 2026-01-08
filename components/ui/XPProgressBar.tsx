import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import COLORS from '../../app/constants/colors';

type Props = {
  xp: number;
  level: number;
};

export default function XPProgressBar({ xp, level }: Props) {
  const progress = useSharedValue(0);

  const currentXP = xp % 100;
  const percentage = (currentXP / 100) * 100;

  useEffect(() => {
    progress.value = withTiming(percentage, { duration: 600 });
  }, [xp]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.level}>Nível {level}</Text>
        <Text style={styles.xp}>
          {currentXP}/100 XP
        </Text>
      </View>

      <View style={styles.barBackground}>
        <Animated.View style={[styles.barFill, animatedStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  level: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  xp: {
    color: COLORS.muted,
    fontSize: 14,
  },
  barBackground: {
    height: 14,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 10,
  },
});
