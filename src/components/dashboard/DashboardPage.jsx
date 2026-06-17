import React, { useState } from 'react';
import { useDriverRoutes } from '../../hooks/useRoutes';
import { useDriverStops, useUpdateStopStatus } from '../../hooks/useStops';
import { useAttendanceLocal } from '../../hooks/useAttendance';
import { useLocationSync } from '../../hooks/useLocationSync';
import { AttendancePanel } from '../attendance/AttendancePanel';
import { StatCard } from './StatCard';
import { MapView } from '../map/MapView';
import { StopsList } from '../stops/StopsList';
import { StopDetail } from '../stops/StopDetail';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { ErrorState } from '../common/ErrorState';
import { EmptyState } from '../common/EmptyState';
import { Map, Package, CheckCircle, AlertTriangle, Route, Clock } from 'lucide-react';
import { StopStatus } from '../../utils/constants';
import { decodePolyline } from '../../utils/polyline';

export const DashboardPage = () => {
  const [selectedStop, setSelectedStop] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Data Hooks
  const { isCheckedIn } = useAttendanceLocal();
  const { data: routesData, isLoading: loadingRoutes, error: routesError, refetch: refetchRoutes } = useDriverRoutes();
  const { data: stopsData, isLoading: loadingStops, error: stopsError, refetch: refetchStops } = useDriverStops();
  const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateStopStatus();

  // Location Sync Hook (active when checked in)
  const { latitude, longitude, syncStatus } = useLocationSync(isCheckedIn, 10000);

  // Derived Data
  const activeRoutes = Array.isArray(routesData) ? routesData : (routesData?.content || []);
  const currentRoute = activeRoutes.length > 0 ? activeRoutes[0] : null; // Assume first is active for MVP
  const allStops = Array.isArray(stopsData) ? stopsData : (stopsData?.content || []);
  
  // Sort stops by sequence
  const sortedStops = [...allStops].sort((a, b) => a.sequenceNumber - b.sequenceNumber);
  
  // Stats
  const totalStops = allStops.length;
  const completedStops = allStops.filter(s => s.status === StopStatus.DELIVERED).length;
  const failedStops = allStops.filter(s => s.status === StopStatus.FAILED).length;
  const pendingStops = totalStops - completedStops - failedStops;

  // Actions
  const handleStopClick = (stop) => {
    setSelectedStop(stop);
    setIsDetailOpen(true);
  };

  const handleStopAction = (stop, action, reason = null) => {
    let newStatus;
    if (action === 'start') newStatus = StopStatus.OUT_FOR_DELIVERY;
    else if (action === 'complete') newStatus = StopStatus.DELIVERED;
    else if (action === 'fail') newStatus = StopStatus.FAILED;
    
    if (newStatus) {
      updateStatus(
        { id: stop.orderId, status: newStatus, failedReasonNotes: reason },
        {
          onSuccess: () => {
            if (isDetailOpen) setIsDetailOpen(false);
          }
        }
      );
    }
  };

  if (loadingRoutes || loadingStops) {
    return <LoadingSkeleton count={4} />;
  }

  if (routesError || stopsError) {
    return <ErrorState 
      message={routesError?.message || stopsError?.message} 
      onRetry={() => { refetchRoutes(); refetchStops(); }} 
    />;
  }

  const polylineCoords = currentRoute?.routePolyline ? decodePolyline(currentRoute.routePolyline) : [];

  return (
    <div className="space-y-6">
      <AttendancePanel />

      {!isCheckedIn ? (
        <EmptyState 
          icon={Route} 
          title="Check in to start" 
          message="Please check in to view your assigned routes and start tracking." 
        />
      ) : activeRoutes.length === 0 ? (
        <EmptyState 
          title="No Routes Assigned" 
          message="You don't have any assigned routes for today. Contact your dispatcher." 
        />
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Total Stops" value={totalStops} icon={Package} colorClass="text-blue-500" bgClass="bg-blue-500/10" />
            <StatCard title="Pending" value={pendingStops} icon={Clock} colorClass="text-yellow-500" bgClass="bg-yellow-500/10" />
            <StatCard title="Completed" value={completedStops} icon={CheckCircle} colorClass="text-green-500" bgClass="bg-green-500/10" />
            <StatCard title="Failed" value={failedStops} icon={AlertTriangle} colorClass="text-red-500" bgClass="bg-red-500/10" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Map className="h-5 w-5 text-blue-500" /> Live Map
                </h2>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="text-[var(--text-muted)]">GPS:</span>
                  <div className="flex items-center gap-1.5 bg-[var(--bg-surface)] px-2 py-1 rounded-full border border-[var(--border-color)]">
                    <div className={`h-2 w-2 rounded-full ${syncStatus === 'syncing' ? 'bg-yellow-500 animate-pulse' : syncStatus === 'synced' ? 'bg-green-500' : syncStatus === 'error' ? 'bg-red-500' : 'bg-gray-500'}`}></div>
                    <span className="capitalize">{syncStatus}</span>
                  </div>
                </div>
              </div>
              
              <div className="h-[400px] lg:h-[600px]">
                <MapView 
                  driverLat={latitude} 
                  driverLng={longitude} 
                  routePolylineCoords={polylineCoords}
                  stops={sortedStops}
                />
              </div>
            </div>

            {/* Stops Column */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Package className="h-5 w-5 text-blue-500" /> Today's Stops
              </h2>
              <StopsList 
                stops={sortedStops} 
                onStopClick={handleStopClick}
                onStopAction={handleStopAction}
              />
            </div>
          </div>
        </>
      )}

      {/* Detail Drawer */}
      <StopDetail 
        stop={selectedStop}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onAction={handleStopAction}
        isUpdating={isUpdatingStatus}
      />
    </div>
  );
};
