import React from 'react';

import {
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { colors } from '../../styles/colors';

type Props = {
  value: string;
  placeholder?: string;
  onChangeText: (
    text: string,
  ) => void;
};

export const SearchInput = ({
  value,
  placeholder = 'Search...',
  onChangeText,
}: Props) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        placeholder={placeholder}
        placeholderTextColor={
          colors.secondaryText
        }
        style={styles.input}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  input: {
    height: 55,
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    color: colors.text,
    fontSize: 16,
  },
});