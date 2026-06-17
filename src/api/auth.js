import { apiClient } from './client';

export const login = async (employeeId, password) => {
  const response = await apiClient.post('/auth/login', { employeeId, password });
  return response.data; // The envelope unwrap gives us `{ status, data }`, we want `data`
};
