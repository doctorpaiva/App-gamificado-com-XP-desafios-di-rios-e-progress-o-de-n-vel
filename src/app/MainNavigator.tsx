import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { useTheme } from '../theme/ThemeContext';

// ⚠️ Telas (por enquanto pode ser placeholders)
import { Text, View } from 'react-native';

const Stack = createNativeStackNavigator();

/* ---------- TELAS DE TESTE ---------- */
function HomeScreen() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text }}>Home</Text>
    </View>
  );
}

function CasesScreen() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text }}>Casos Clínicos</Text>
    </View>
  );
}
/* ----------------------------------- */

export default function MainNavigator() {
  const { theme } = useTheme();

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Cases" component={CasesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
