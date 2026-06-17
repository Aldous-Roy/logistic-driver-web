import { apiClient } from './client';

export const getRouteById = async (id) => {
  const res = await apiClient.get(`/routes/${id}`);
  return res.data;
};

export const getRouteStops = async (routeId, page = 0, size = 100) => {
  const res = await apiClient.get(`/routes/${routeId}/stops`, { params: { page, size } });
  return res.data;
};
