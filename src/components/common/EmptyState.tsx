import React from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from './AppText';

import { colors } from '../../styles/colors';

type Props = {
  title: string;
  description?: string;
};

export const EmptyState = ({
  title,
  description,
}: Props) => {
  return (
    <View style={styles.container}>
      <AppText style={styles.title}>
        {title}
      </AppText>

      {description ? (
        <AppText
          style={styles.description}
        >
          {description}
        </AppText>
      ) : null}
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
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: colors.secondaryText,
    textAlign: 'center',
    lineHeight: 22,
  },
});