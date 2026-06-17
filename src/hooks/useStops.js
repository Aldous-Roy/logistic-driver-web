import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getStops } from '../api/driver';
import { updateStopStatus } from '../api/stops';
import { getRouteStops } from '../api/routes';
import toast from 'react-hot-toast';

export const useDriverStops = (page = 0, size = 100) => {
  return useQuery({
    queryKey: ['driverStops', page, size],
    queryFn: () => getStops(page, size),
    refetchInterval: 30000,
  });
};

export const useRouteStops = (routeId, page = 0, size = 100) => {
  return useQuery({
    queryKey: ['routeStops', routeId, page, size],
    queryFn: () => getRouteStops(routeId, page, size),
    enabled: !!routeId,
    refetchInterval: 30000,
  });
};

export const useUpdateStopStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status, failedReasonNotes }) => updateStopStatus(id, status, failedReasonNotes),
    onSuccess: (data) => {
      // Invalidate both lists to ensure fresh data
      queryClient.invalidateQueries({ queryKey: ['driverStops'] });
      queryClient.invalidateQueries({ queryKey: ['routeStops'] });
      toast.success(`Stop marked as ${data.status}`);
    },
    onError: (error) => {
      const msg = error.response?.data?.data || error.message || 'Failed to update stop status';
      toast.error(msg);
    },
  });
};
