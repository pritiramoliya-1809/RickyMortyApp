import React from 'react';

import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { useCharacterDetail } from '@/hooks/useChracterDetail';

import { ScreenLoader } from '@/components/common/ScreenLoader';

import { ErrorState } from '@/components/common/ErrorState';

import { AppImage } from '@/components/common/AppImage';

import { AppText } from '@/components/common/AppText';

import { StatusBadge } from '@/components/common/StatusBadge';

import { PrimaryButton } from '@/components/common/PrimaryButton';

import { colors } from '@/styles/colors';

import { RootState } from '@/store/store';

import {
  addFavourite,
  removeFavourite,
} from '../favourites/favourites.slice';

import {
  RootStackParamList,
} from '@/navigation/types';

type Props =
  NativeStackScreenProps<
    RootStackParamList,
    'CharacterDetail'
  >;

export default function CharacterDetailScreen({
  route,
}: Props) {
  const { id } = route.params;

  const dispatch = useDispatch();

  const favourites = useSelector(
    (state: RootState) =>
      state.favourites.ids,
  );

  const isFavourite =
    favourites.includes(id);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useCharacterDetail(id);

  if (isLoading) {
    return <ScreenLoader />;
  }

  if (isError || !data) {
    return (
      <ErrorState
        onRetry={refetch}
      />
    );
  }

  const onFavouritePress = () => {
    if (isFavourite) {
      dispatch(removeFavourite(id));
    } else {
      dispatch(addFavourite(id));
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <AppImage
          uri={data.image}
          style={styles.image}
        />
      </View>

      <AppText style={styles.name}>
        {data.name}
      </AppText>

      <StatusBadge
        status={data.status}
      />

      <View style={styles.button}>
        <PrimaryButton
          title={
            isFavourite
              ? 'Remove Favourite'
              : 'Add Favourite'
          }
          onPress={
            onFavouritePress
          }
        />
      </View>

      <View style={styles.info}>
        <AppText>
          Species: {data.species}
        </AppText>

        <AppText>
          Gender: {data.gender}
        </AppText>

        <AppText>
          Origin:
          {' '}
          {data.origin.name}
        </AppText>

        <AppText>
          Location:
          {' '}
          {data.location.name}
        </AppText>

        <AppText>
          Episodes:
          {' '}
          {data.episode.length}
        </AppText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
    padding: 16,
  },

  imageContainer: {
    alignItems: 'center',
    marginTop: 20,
  },

  image: {
    width: 220,
    height: 220,
    borderRadius: 24,
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 12,
  },

  button: {
    marginTop: 20,
  },

  info: {
    marginTop: 30,
    gap: 18,
  },
});