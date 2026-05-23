import { AppText } from '@/components/common/AppText';
import { RootState } from '@/store/store';
import { colors } from '@/styles/colors';
import React from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import { useSelector } from 'react-redux';

export default function FavouritesScreen() {
  const favourites = useSelector(
    (state: RootState) =>
      state.favourites.ids,
  );

  return (
    <View style={styles.container}>
      {favourites.length === 0 ? (
        <View style={styles.empty}>
          <AppText>
            No Favourites Added
          </AppText>
        </View>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={item =>
            item.toString()
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <AppText>
                Character ID:
                {' '}
                {item}
              </AppText>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
    padding: 16,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#1f1f1f',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
});