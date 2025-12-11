import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './telas/Home';
import Perfil from './telas/Perfil';


const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    Perfil: Perfil 
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}