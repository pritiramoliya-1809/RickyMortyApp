import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  response => response,
  error => {
    console.log(error.response);
    return Promise.reject(error);
  },
);