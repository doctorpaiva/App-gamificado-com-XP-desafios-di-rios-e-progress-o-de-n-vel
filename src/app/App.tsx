import React from 'react';
import { ProgressProvider } from '../context/ProgressContext';
import { ThemeProvider } from '../theme/ThemeContext';
import MainNavigator from './MainNavigator';

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <MainNavigator />
      </ProgressProvider>
    </ThemeProvider>
  );
}
