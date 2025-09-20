import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { RunProvider } from './src/context/RunContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <RunProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </RunProvider>
  );
}