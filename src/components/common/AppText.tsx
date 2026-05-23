import React from 'react';
import {
  Text,
  TextProps,
  StyleSheet,
} from 'react-native';

export const AppText = ({
  children,
  style,
  ...props
}: TextProps) => {
  return (
    <Text style={[styles.text, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    color: '#fff',
    fontSize: 15,
  },
});