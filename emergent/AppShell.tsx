import { useAuth } from './emergent/hooks/useAuth';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AuthScreen from './screens/AuthScreen';
import Dashboard from './screens/Dashboard';
import ModuleGallery from './screens/ModuleGallery';
import BadgeGallery from './screens/BadgeGallery';
import StreakCalendar from './screens/StreakCalendar';




const Stack = createNativeStackNavigator();

export default function AppShell() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Auth">
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
	<Stack.Screen name="Dashboard" component={Dashboard} />
	<Stack.Screen name="ModuleGallery" component={ModuleGallery} />
	<Stack.Screen name="BadgeGallery" component={BadgeGallery} />
	<Stack.Screen name="StreakCalendar" component={StreakCalendar} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}