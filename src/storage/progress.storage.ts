import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProgressResponse } from '../types/progress';

const KEY = '@meduca:progress';

export async function saveProgress(progress: ProgressResponse) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(progress));
  } catch (e) {
    console.log('Erro ao salvar progresso', e);
  }
}

export async function loadProgress(): Promise<ProgressResponse | null> {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.log('Erro ao carregar progresso', e);
    return null;
  }
}
