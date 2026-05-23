import React from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from './AppText';

export const StatusBadge = ({
  status,
}: {
  status: string;
}) => {
  return (
    <View style={styles.badge}>
      <AppText>{status}</AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#00cc99',
    borderRadius: 30,
    alignSelf: 'flex-start',
    marginTop: 5,
  },
});