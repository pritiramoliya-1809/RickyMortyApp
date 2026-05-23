import { useQuery } from '@tanstack/react-query';

import { getCharacterById } from '../api/services/character.service';

export const useCharacterDetail = (
  id: number,
) => {
  return useQuery({
    queryKey: ['character-detail', id],

    queryFn: () => getCharacterById(id),
  });
};