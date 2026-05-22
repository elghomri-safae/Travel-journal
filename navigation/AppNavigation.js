import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import FormulaireScreen from '../screens/FormulaireScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
// Le header est généré automatiquement par React Navigation dans un Stack Navigator.
//Avec headerShown: false, on désactive ce header automatique pour utiliser éventuellement un header personnalisé.
      >
       
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Formulaire" component={FormulaireScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


// 1. <NavigationContainer>

// C’est le conteneur principal de navigation.

// Il :
// gère tout le système de navigation,
// garde l’état des écrans,
// sait quel écran est affiché,
// permet les transitions entre pages.
// NavigationContainer est le composant racine qui englobe toute
//  la navigation de l’application et gère l’état de navigation.

// 2. <Stack.Navigator>

// C’est le système de navigation en pile (“stack”).

// Stack.Navigator permet de gérer une navigation par pile d’écrans, 
// où chaque nouvel écran est ajouté au-dessus du précédent.