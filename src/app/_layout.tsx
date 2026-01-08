import { Stack } from 'expo-router';

import { ProgressProvider } from '@/context/ProgressContext';
import { StreakProvider } from '@/context/StreakContext';
import { ThemeProvider } from '@/theme/ThemeContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <StreakProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </StreakProvider>
      </ProgressProvider>
    </ThemeProvider>
  );
}
