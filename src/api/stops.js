import { apiClient } from './client';

export const updateStopStatus = async (id, status, failedReasonNotes = null) => {
  let res;
  if (status === 'OUT_FOR_DELIVERY') {
    res = await apiClient.post(`/stops/${id}/start-delivery`);
  } else if (status === 'DELIVERED') {
    res = await apiClient.post(`/stops/${id}/complete-delivery`);
  } else if (status === 'FAILED') {
    res = await apiClient.post(`/stops/${id}/fail-delivery`, { reason: failedReasonNotes });
  } else {
    res = await apiClient.patch(`/stops/${id}/status`, { status, failedReasonNotes });
  }
  return res.data;
};
