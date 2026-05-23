import React from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import { Episode } from '../../types/episode.types';
import { AppText } from '../common/AppText';

export const EpisodesHorizontalList = ({
  episodes,
}: {
  episodes: Episode[];
}) => {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={episodes}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <AppText style={styles.name}>
            {item.name}
          </AppText>

          <AppText>
            {item.episode}
          </AppText>

          <AppText>
            {item.air_date}
          </AppText>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    width: 220,
    backgroundColor: '#1f1f1f',
    marginRight: 16,
    borderRadius: 16,
    padding: 16,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
});