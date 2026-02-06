import 'react-native-reanimated';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import Tabs from './src/navigation/Tabs';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { getDb } from './src/db/sqlite';
import { seedIfEmpty } from './src/db/seed';

const appTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#ffffff',
  },
};

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      await getDb();
      await seedIfEmpty();
      setReady(true);
    })();
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#0f766e" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={appTheme}>
      <StatusBar style="dark" />
      <Tabs />
    </NavigationContainer>
  );
}
