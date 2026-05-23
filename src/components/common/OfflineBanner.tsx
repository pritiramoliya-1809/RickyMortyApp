import React from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from './AppText';

export const OfflineBanner = () => {
  return (
    <View style={styles.container}>
      <AppText>
        No Internet Connection
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 10,
    alignItems: 'center',
  },
});