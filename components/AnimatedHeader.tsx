import { Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { TYPOGRAPHY } from '../theme/typography';

export default function AnimatedHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const { colors } = useTheme();

  return (
    <Animated.View entering={FadeInDown.duration(600)}>
      <Text style={[TYPOGRAPHY.titleXL, { color: colors.text }]}>
        {title}
      </Text>

      {subtitle && (
        <Text
          style={[
            TYPOGRAPHY.body,
            { color: colors.muted, marginTop: 6 },
          ]}
        >
          {subtitle}
        </Text>
      )}
    </Animated.View>
  );
}
