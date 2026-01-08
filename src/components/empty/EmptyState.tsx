import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { TYPOGRAPHY } from '../../theme/typography';

type Props = {
  icon?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
};

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {icon && (
        <Text style={styles.icon}>{icon}</Text>
      )}

      <Text
        style={[
          TYPOGRAPHY.subtitle,
          { color: colors.text, marginBottom: 6 },
        ]}
      >
        {title}
      </Text>

      <Text
        style={[
          TYPOGRAPHY.body,
          {
            color: colors.muted,
            textAlign: 'center',
            marginBottom: 20,
          },
        ]}
      >
        {description}
      </Text>

      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
});
