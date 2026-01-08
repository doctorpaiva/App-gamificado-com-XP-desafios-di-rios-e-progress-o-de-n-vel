import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Badge } from '../../types/badge';

type Props = {
  badge: Badge;
  onClose: () => void;
};

export default function BadgeModal({ badge, onClose }: Props) {
  return (
    <Modal transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View
          entering={ZoomIn.duration(500)}
          style={styles.card}
        >
          <Text style={styles.icon}>{badge.icon}</Text>
          <Text style={styles.title}>{badge.title}</Text>
          <Text style={styles.desc}>{badge.description}</Text>

          <Text style={styles.close} onPress={onClose}>
            Continuar
          </Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#020617',
    padding: 28,
    borderRadius: 22,
    alignItems: 'center',
    width: '80%',
  },
  icon: {
    fontSize: 52,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 12,
  },
  desc: {
    color: '#94A3B8',
    textAlign: 'center',
    marginVertical: 12,
  },
  close: {
    color: '#22D3EE',
    fontWeight: '700',
    marginTop: 12,
  },
});
