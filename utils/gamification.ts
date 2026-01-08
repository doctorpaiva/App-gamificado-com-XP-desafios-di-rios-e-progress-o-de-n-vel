import { View, StyleSheet } from 'react-native';
import Shimmer from './Shimmer';

export default function ClinicalCaseSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Shimmer width="65%" height={18} />
        <Shimmer width={60} height={18} borderRadius={10} />
      </View>

      <Shimmer width="100%" height={14} />
      <View style={{ height: 8 }} />
      <Shimmer width="100%" height={14} />
      <View style={{ height: 8 }} />
      <Shimmer width="80%" height={14} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
});
