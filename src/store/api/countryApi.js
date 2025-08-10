import { apiRequest } from './api';

export const getCountry = async () => {
  return apiRequest('get', 'api/country');
};
