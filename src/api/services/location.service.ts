import { apiClient } from '../client';

import {
  LocationResponse,
} from '../../types/location.types';

export const getLocations = async (
  page: number,
): Promise<LocationResponse> => {
  const response =
    await apiClient.get(
      `/location?page=${page}`,
    );

  return response.data;
};