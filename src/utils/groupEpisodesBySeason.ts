import { Episode } from '../types/episode.types';

export const groupEpisodesBySeason = (
  episodes: Episode[],
) => {
  return episodes.reduce(
    (
      accumulator: Record<
        string,
        Episode[]
      >,
      episode,
    ) => {
      const season =
        episode.episode.substring(0, 3);

      if (!accumulator[season]) {
        accumulator[season] = [];
      }

      accumulator[season].push(episode);

      return accumulator;
    },
    {},
  );
};