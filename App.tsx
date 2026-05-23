import 'react-native-gesture-handler';
import 'react-native-reanimated';

import React, { Suspense } from 'react';

import { ActivityIndicator } from 'react-native';

import { AppProviders } from './src/providers/AppProviders';
import { RootNavigator } from '@/navigation/RootNavigaor';

export default function App() {
  return (
    <AppProviders>
      <Suspense fallback={<ActivityIndicator />}>
        <RootNavigator />
      </Suspense>
    </AppProviders>
  );
}