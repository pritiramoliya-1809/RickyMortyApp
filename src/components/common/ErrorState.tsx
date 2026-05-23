import React from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from './AppText';

import { PrimaryButton } from './PrimaryButton';

type Props = {
  title?: string;
  onRetry: () => void;
};

export const ErrorState = ({
  title = 'Something went wrong',
  onRetry,
}: Props) => {
  return (
    <View style={styles.container}>
      <AppText style={styles.title}>
        {title}
      </AppText>

      <View style={styles.button}>
        <PrimaryButton
          title="Retry"
          onPress={onRetry}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },

  button: {
    width: 180,
  },
});