import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './contexts/AuthContext';
import LoginScreen from './Screens/LoginScreen';
import HomeScreen from './Screens/HomeScreen';
import AddScreen from './Screens/AddScreen';
import ProfileScreen from './Screens/ProfileScreen';
import DetailScreen from './Screens/DetailScreen'; // New Import

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator Setup
function BottomTabNavigator() {
  const iconMap = {
    Home: ['home', 'home-outline'],
    Add: ['add-circle', 'add-circle-outline'],
    Profile: ['person', 'person-outline'],
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size, color }) => {
          const iconName = iconMap[route.name]?.[focused ? 0 : 1] || 'help-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
        tabBarActiveTintColor: '#2E7D32', // Roomie Green
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Add" component={AddScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Main App Wrapper
export default function App() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            {/* 1. Auth Stack */}
            <Stack.Screen name="Login" component={LoginScreen} />

            {/* 2. Main App Tab Stack */}
            <Stack.Screen name="MainTabs" component={BottomTabNavigator} />

            {/* 3. Property Detail Screen (Added to Stack for navigation from Home) */}
            <Stack.Screen 
              name="Details" 
              component={DetailScreen} 
              options={{ 
                headerShown: true, 
                title: 'Property Details',
                headerTintColor: '#2E7D32' 
              }} 
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </AuthProvider>
  );
}