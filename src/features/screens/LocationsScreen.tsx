import { LocationCard } from '@/components/cards/LocationCard';
import { ErrorState } from '@/components/common/ErrorState';
import { ScreenLoader } from '@/components/common/ScreenLoader';
import { useLocations } from '@/hooks/useLocation';
import { colors } from '@/styles/colors';
import React from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

;

export default function LocationsScreen() {
  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
  } = useLocations();

  const locations =
    data?.pages.flatMap(
      page => page.results,
    ) ?? [];

  if (isLoading) {
    return <ScreenLoader />;
  }

  if (isError) {
    return (
      <ErrorState
        onRetry={refetch}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={locations}
        renderItem={({ item }) => (
          <LocationCard item={item} />
        )}
        keyExtractor={item =>
          item.id.toString()
        }
        onEndReached={() => {
          if (hasNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
    padding: 16,
  },
});