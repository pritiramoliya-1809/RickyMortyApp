import React from 'react';

import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

import { colors } from '../../styles/colors';
import { AppText } from './AppText';

export const PrimaryButton = ({
  title,
  loading,
  onPress,
}: {
  title: string;
  loading?: boolean;
  onPress: () => void;
}) => {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <AppText style={styles.title}>
          {title}
        </AppText>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 55,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontWeight: '700',
  },
});