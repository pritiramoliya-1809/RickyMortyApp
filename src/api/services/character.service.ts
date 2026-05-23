import { apiClient } from '../client';
import {
  Character,
  CharacterResponse,
} from '../../types/character.types';

export const getCharacters = async (
  page: number,
  search: string,
  status: string,
  gender: string,
): Promise<CharacterResponse> => {
  const response = await apiClient.get('/character', {
    params: {
      page,
      name: search,
      status,
      gender,
    },
  });

  return response.data;
};

export const getCharacterById = async (
  id: number,
): Promise<Character> => {
  const response = await apiClient.get(`/character/${id}`);

  return response.data;
};