import { getEpisodes } from '@/api/services/episode.sevice';
import { useInfiniteQuery } from '@tanstack/react-query';


export const useEpisodes = () => {
  return useInfiniteQuery({
    queryKey: ['episodes'],

    queryFn: ({
      pageParam = 1,
    }) => getEpisodes(pageParam),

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
};