import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Roboto_400Regular, Roboto_500Medium } from '@expo-google-fonts/roboto';
import { Ubuntu_700Bold, useFonts } from '@expo-google-fonts/ubuntu';

import Routs from './src/routes';

export default function App() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Ubuntu_700Bold

  })

  // expo-app-loading foi removido do Expo; enquanto as fontes carregam a
  // splash screen nativa continua visível.
  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* Android é edge-to-edge por padrão; a status bar já é transparente */}
      <StatusBar barStyle="dark-content" />
      <Routs />
    </GestureHandlerRootView>

  );
};
