import React from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { Character } from '../../types/character.types';
import { AppImage } from '../common/AppImage';
import { AppText } from '../common/AppText';
import { StatusBadge } from '../common/StatusBadge';
import { Pressable, StyleSheet,View } from 'react-native';

export const CharacterCard = React.memo(
  ({
    item,
    onPress,
  }: {
    item: Character;
    onPress: () => void;
  }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    return (
      <Pressable
        onPressIn={() => {
          scale.value = withSpring(0.95);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
        }}
        onPress={onPress}
      >
        <Animated.View
          style={[styles.container, animatedStyle]}
        >
          <AppImage uri={item.image} />

          <View style={styles.content}>
            <AppText style={styles.title}>
              {item.name}
            </AppText>

            <StatusBadge status={item.status} />

            <AppText>{item.species}</AppText>

            <AppText>
              {item.location.name}
            </AppText>
          </View>
        </Animated.View>
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1e1e1e',
    marginBottom: 15,
    padding: 14,
    borderRadius: 20,
  },

  content: {
    marginLeft: 14,
    flex: 1,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
  },
});