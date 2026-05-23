import React from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import { RouteProp } from '@react-navigation/native';

import { CharacterCard } from '../../components/cards/CharacterCard';

import { AppText } from '../../components/common/AppText';

export default function LocationResidentsScreen({
  route,
}: {
  route: RouteProp<
    {
      params: {
        residents: string[];
      };
    },
    'params'
  >;
}) {
  const { residents } = route.params;

  return (
    <View style={styles.container}>
      <FlatList
        data={residents}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <AppText>
              Resident API:
            </AppText>

            <AppText>{item}</AppText>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },

  card: {
    backgroundColor: '#1f1f1f',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
});