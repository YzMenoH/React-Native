import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import Home from './telas/Home';
import TelaPerfil from './telas/TelaPerfil';


const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    TelaPerfil: TelaPerfil,
  },

    screenOptions: {
    headerStyle: { backgroundColor: '#0f1129ff' },
    headerTintColor: '#fff',
    headerTitleAlign: 'center',
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}

