import React, { useState } from 'react';

import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleSheet,
  View,
} from 'react-native';

type Props = {
  uri: string;
  style?: ImageStyle;
};

export const AppImage = ({
  uri,
  style,
}: Props) => {
  const [loading, setLoading] =
    useState(true);

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator
            color="#00ffcc"
          />
        </View>
      )}

      <Image
        source={{ uri }}
        style={[styles.image, style]}
        resizeMode="cover"
        onLoadEnd={() =>
          setLoading(false)
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: 14,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 14,
  },

  loader: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
});