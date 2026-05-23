import { getLocations } from '@/api/services/location.service';
import { useInfiniteQuery } from '@tanstack/react-query';


export const useLocations = () => {
  return useInfiniteQuery({
    queryKey: ['locations'],

    queryFn: ({
      pageParam = 1,
    }) => getLocations(pageParam),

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