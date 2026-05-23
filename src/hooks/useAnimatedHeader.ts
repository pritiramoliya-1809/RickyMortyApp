import { useRef } from 'react';

import { Animated } from 'react-native';

export const useAnimatedHeader = () => {
  const scrollY = useRef(
    new Animated.Value(0),
  ).current;

  const translateY =
    scrollY.interpolate({
      inputRange: [0, 100],
      outputRange: [0, -80],
      extrapolate: 'clamp',
    });

  return {
    scrollY,
    translateY,
  };
};