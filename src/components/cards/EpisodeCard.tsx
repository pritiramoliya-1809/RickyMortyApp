import React from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';


import { AppText } from '../common/AppText';

import { colors } from '../../styles/colors';
import { Episode } from '@/types/episode.types';

type Props = {
  item: Episode;
};

export const EpisodeCard = ({
  item,
}: Props) => {
  return (
    <View style={styles.container}>
      <AppText style={styles.name}>
        {item.name}
      </AppText>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Episode:
        </AppText>

        <AppText>
          {item.episode}
        </AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Air Date:
        </AppText>

        <AppText>
          {item.air_date}
        </AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Characters:
        </AppText>

        <AppText>
          {
            item.characters.length
          }
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },

  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  label: {
    fontWeight: '700',
    marginRight: 8,
  },
});