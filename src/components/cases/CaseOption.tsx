import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  text: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function CaseOption({
  text,
  onPress,
  disabled,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.option,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    backgroundColor: '#020617',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
});
