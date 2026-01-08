import { Modal, Pressable, StyleSheet, Text } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  ZoomIn,
} from 'react-native-reanimated';
import { useTheme } from '../../theme/ThemeContext';

type Props = {
  level: number;
  onClose: () => void;
};

export default function LevelUpModal({
  level,
  onClose,
}: Props) {
  const { colors } = useTheme();

  return (
    <Modal transparent animationType="none">
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={styles.overlay}
      >
        <Animated.View
          entering={ZoomIn}
          style={[
            styles.card,
            { backgroundColor: colors.card },
          ]}
        >
          <Text style={[styles.emoji]}>🎉</Text>

          <Text
            style={[
              styles.title,
              { color: colors.text },
            ]}
          >
            Level Up!
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: colors.text, opacity: 0.7 },
            ]}
          >
            Você alcançou o nível {level}
          </Text>

          <Pressable
            onPress={onClose}
            style={[
              styles.button,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={styles.buttonText}>
              Continuar
            </Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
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
    width: '85%',
    padding: 28,
    borderRadius: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
