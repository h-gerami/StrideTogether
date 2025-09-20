import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import RunsNearbyScreen from '../screens/RunsNearbyScreen';
import CreateRunScreen from '../screens/CreateRunScreen';
import RunDetailsScreen from '../screens/RunDetailsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const RunsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="RunsNearby"
      component={RunsNearbyScreen}
      options={{ title: 'Runs Nearby' }}
    />
    <Stack.Screen
      name="RunDetails"
      component={RunDetailsScreen}
      options={{ title: 'Run Details' }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'RunsNearby') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'CreateRun') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } else {
              iconName = 'list';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen
          name="RunsNearby"
          component={RunsStack}
          options={{ title: 'Runs Nearby' }}
        />
        <Tab.Screen
          name="CreateRun"
          component={CreateRunScreen}
          options={{ title: 'Create Run' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
