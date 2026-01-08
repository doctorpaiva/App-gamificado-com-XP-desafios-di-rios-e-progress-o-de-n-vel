import { Pressable, Text } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { TYPOGRAPHY } from '../../theme/typography';
import EmptyState from './EmptyState';

export default function EmptyCases({
  onStart,
}: {
  onStart: () => void;
}) {
  const { colors } = useTheme();

  return (
    <EmptyState
      icon="🩺"
      title="Nenhum caso iniciado"
      description="Comece agora uma simulação clínica baseada em situações reais da prática médica."
      action={
        <Pressable
          onPress={onStart}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 14,
            backgroundColor: colors.primary,
          }}
        >
          <Text
            style={[
              TYPOGRAPHY.body,
              { color: '#fff', fontWeight: '600' },
            ]}
          >
            Iniciar caso clínico
          </Text>
        </Pressable>
      }
    />
  );
}
