/**
 * App.tsx principal basé sur l'analyse de l'architecture Angular
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Navigation
import AppNavigator from './src/navigation/AppNavigator';

// Store
import { useAppStore } from './src/hooks/useAppStore';

// Configuration React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const App: React.FC = () => {
  const theme = useAppStore((state) => state.ui.theme);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={theme === 'dark' ? '#111827' : '#ffffff'}
        />
        <AppNavigator />
        <Toast />
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default App;