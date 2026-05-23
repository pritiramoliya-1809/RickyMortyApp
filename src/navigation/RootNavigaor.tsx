import React from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import CharacterListScreen from '@/features/screens/CharacterListScreen';

import CharacterDetailScreen from '@/features/screens/CharacterDetailScreen';

import {
  BottomTabParamList,
  RootStackParamList,
} from './types';
import EpisodesScreen from '@/features/screens/EpisodesScreen';
import LocationsScreen from '@/features/screens/LocationsScreen';
import FavouritesScreen from '@/features/screens/FavouritesScreen';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

const Tab =
  createBottomTabNavigator<BottomTabParamList>();

function CharactersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CharacterList"
        component={
          CharacterListScreen
        }
        options={{
          title: 'Characters',
        }}
      />

      <Stack.Screen
        name="CharacterDetail"
        component={
          CharacterDetailScreen
        }
        options={{
          title:
            'Character Detail',
        }}
      />
    </Stack.Navigator>
  );
}

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="CharactersTab"
        component={CharactersStack}
        options={{
          title: 'Characters',
        }}
      />

      <Tab.Screen
        name="Episodes"
        component={EpisodesScreen}
      />

      <Tab.Screen
        name="Locations"
        component={LocationsScreen}
      />

      <Tab.Screen
        name="Favourites"
        component={
          FavouritesScreen
        }
      />
    </Tab.Navigator>
  );
}

export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <BottomTabs />
    </NavigationContainer>
  );
};