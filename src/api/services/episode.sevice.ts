import { apiClient } from '../client';

import {
  EpisodeResponse,
} from '../../types/episode.types';

export const getEpisodes = async (
  page: number,
): Promise<EpisodeResponse> => {
  const response =
    await apiClient.get(
      `/episode?page=${page}`,
    );

  return response.data;
};