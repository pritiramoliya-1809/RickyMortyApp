import React, {
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  StyleSheet,
  View,
} from 'react-native';

import {
  useNavigation,
} from '@react-navigation/native';

import {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useInfiniteQuery,
} from '@tanstack/react-query';

import { useDebounce } from '@/hooks/useDebounce';

import { getCharacters } from '@/api/services/character.service';

import { CharacterCard } from '@/components/cards/CharacterCard';

import { ErrorState } from '@/components/common/ErrorState';

import { SearchInput } from '@/components/common/SearchInput';

import { EmptyState } from '@/components/common/EmptyState';

import { colors } from '@/styles/colors';

import {
  Character,
  CharacterResponse,
} from '@/types/character.types';

type RootStackParamList = {
  CharacterList: undefined;

  CharacterDetail: {
    id: number;
  };
};

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

export default function CharacterListScreen() {
  const navigation =
    useNavigation<NavigationProp>();

  const [search, setSearch] =
    useState('');

  const debouncedSearch =
    useDebounce(search);

  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<
    CharacterResponse
  >({
    queryKey: [
      'characters',
      debouncedSearch,
    ],

    queryFn: ({
      pageParam = 1,
    }) =>
      getCharacters(
        Number(pageParam),
        debouncedSearch,
        '',
        '',
      ),

    initialPageParam: 1,

    getNextPageParam: lastPage => {
      if (!lastPage.info.next) {
        return undefined;
      }

      return Number(
        lastPage.info.next.split(
          'page=',
        )[1],
      );
    },
  });

  const characters = useMemo(() => {
    return (
      data?.pages.flatMap(
        page => page.results,
      ) ?? []
    );
  }, [data]);

  const renderItem: ListRenderItem<
    Character
  > = useCallback(
    ({ item }) => {
      return (
        <CharacterCard
          item={item}
          onPress={() => {
            navigation.navigate(
              'CharacterDetail',
              {
                id: item.id,
              },
            );
          }}
        />
      );
    },
    [navigation],
  );

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
        />
      </View>
    );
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
      <SearchInput
        value={search}
        onChangeText={setSearch}
      />

      {characters.length === 0 ? (
        <EmptyState title="No Characters Found" />
      ) : (
        <FlatList
          data={characters}
          renderItem={renderItem}
          keyExtractor={item =>
            item.id.toString()
          }
          showsVerticalScrollIndicator={
            false
          }
          onEndReached={() => {
            if (hasNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator />
            ) : null
          }
        />
      )}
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

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});