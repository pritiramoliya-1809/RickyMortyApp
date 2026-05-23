import React from 'react';

import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from '../common/AppText';
import { colors } from '../../styles/colors';
import { Location } from '@/types/location.types';

type Props = {
  item: Location;
  onPress?: () => void;
};

export const LocationCard = ({
  item,
  onPress,
}: Props) => {
  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
    >
      <AppText style={styles.name}>
        {item.name}
      </AppText>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Type:
        </AppText>

        <AppText>
          {item.type}
        </AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Dimension:
        </AppText>

        <AppText>
          {item.dimension}
        </AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>
          Residents:
        </AppText>

        <AppText>
          {item.residents.length}
        </AppText>
      </View>
    </Pressable>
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