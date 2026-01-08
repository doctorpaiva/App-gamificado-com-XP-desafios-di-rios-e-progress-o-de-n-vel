import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@meduca:theme';

export async function saveTheme(mode: 'light' | 'dark') {
  await AsyncStorage.setItem(THEME_KEY, mode);
}

export async function loadTheme(): Promise<'light' | 'dark' | null> {
  return AsyncStorage.getItem(THEME_KEY) as Promise<
    'light' | 'dark' | null
  >;
}
