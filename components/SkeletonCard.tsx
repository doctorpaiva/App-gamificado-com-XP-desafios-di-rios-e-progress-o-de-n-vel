import { StyleSheet, View } from 'react-native';
import COLORS from '../app/constants/colors';

export default function SkeletonCard() {
  return <View style={styles.skeleton} />;
}

const styles = StyleSheet.create({
  skeleton: {
    height: 90,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    opacity: 0.5,
    marginBottom: 16,
  },
});
