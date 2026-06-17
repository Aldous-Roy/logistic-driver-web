import { apiClient } from './client';

export const sendLocation = async (latitude, longitude) => {
  const res = await apiClient.post('/tracking/location', { latitude, longitude });
  return res.data;
};
