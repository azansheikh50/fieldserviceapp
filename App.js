import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/context/AppContext';
import AppShell from './src/screens/AppShell';

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="light" />
      <AppShell />
    </AppProvider>
  );
}
