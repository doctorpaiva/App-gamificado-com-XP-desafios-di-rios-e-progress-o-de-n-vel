import { StyleSheet, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { useGamification } from '../../app/context/GamificationContext';
import { getProgressPercentage } from '../../utils/gamification';

export default function XPBar() {
  const { xp } = useGamification();
  const progress = getProgressPercentage(xp);

  const animatedStyle = useAnimatedStyle(() => ({
    width: withTiming(`${progress}%`, { duration: 600 }),
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.fill, animatedStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 10,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
    marginVertical: 8,
  },
  fill: {
    height: '100%',
    backgroundColor: '#38BDF8',
  },
});
