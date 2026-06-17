import { apiClient } from './client';

export const checkIn = async () => {
  const res = await apiClient.post('/drivers/check-in');
  return res.data;
};

export const checkOut = async () => {
  const res = await apiClient.post('/drivers/check-out');
  return res.data;
};

export const getAttendance = async () => {
  const res = await apiClient.get('/drivers/attendance/current');
  return res.data;
};

export const getRoutes = async (page = 0, size = 20) => {
  const res = await apiClient.get('/drivers/routes', { params: { page, size } });
  return res.data;
};

export const getStops = async (page = 0, size = 100) => {
  const res = await apiClient.get('/drivers/stops/today', { params: { page, size } });
  return res.data;
};
