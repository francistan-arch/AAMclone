// In a file named 'AppNavigator.js'
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from './HomeScreen';
import PlaceholderScreen from './PlaceholderScreen'; // Re-use for other tabs

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Trips') iconName = focused ? 'briefcase' : 'briefcase-outline';
          else if (route.name === 'Check-in') iconName = focused ? 'checkbox' : 'checkbox-outline';
          else if (route.name === 'Inbox') iconName = focused ? 'mail' : 'mail-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person-circle' : 'person-circle-outline';
          
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#D92B2F', // Active tab color
        tabBarInactiveTintColor: 'gray',   // Inactive tab color
        headerShown: false, // Important: Hide default header to use our custom one
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Trips" component={PlaceholderScreen} />
      <Tab.Screen name="Check-in" component={PlaceholderScreen} />
      <Tab.Screen name="Inbox" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
