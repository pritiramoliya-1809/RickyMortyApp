import { EpisodeCard } from '@/components/cards/EpisodeCard';
import { AppText } from '@/components/common/AppText';
import { ScreenLoader } from '@/components/common/ScreenLoader';
import { useEpisodes } from '@/hooks/useEpisodes';
import { groupEpisodesBySeason } from '@/utils/groupEpisodesBySeason';
import React, { useMemo } from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

export default function EpisodesScreen() {
  const {
    data,
    isLoading,
  } = useEpisodes();

  const episodes =
    data?.pages.flatMap(
      page => page.results,
    ) ?? [];

  const groupedEpisodes = useMemo(
    () =>
      groupEpisodesBySeason(
        episodes,
      ),
    [episodes],
  );

  if (isLoading) {
    return <ScreenLoader />;
  }

  return (
    <FlatList
      style={styles.container}
      data={Object.entries(
        groupedEpisodes,
      )}
      keyExtractor={item => item[0]}
      renderItem={({ item }) => (
        <View>
          <AppText style={styles.title}>
            {item[0]}
          </AppText>

          {item[1].map(episode => (
            <EpisodeCard
              key={episode.id}
              item={episode}
            />
          ))}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 20,
  },
});