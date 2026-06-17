import { useQuery } from '@tanstack/react-query';
import { getRoutes } from '../api/driver';
import { getRouteById } from '../api/routes';

export const useDriverRoutes = (page = 0, size = 20) => {
  return useQuery({
    queryKey: ['driverRoutes', page, size],
    queryFn: () => getRoutes(page, size),
    refetchInterval: 30000, // Refresh every 30s
  });
};

export const useRouteDetail = (routeId) => {
  return useQuery({
    queryKey: ['routeDetail', routeId],
    queryFn: () => getRouteById(routeId),
    enabled: !!routeId,
  });
};
