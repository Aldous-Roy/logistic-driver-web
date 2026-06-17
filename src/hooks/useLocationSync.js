import { useEffect, useRef, useState } from 'react';
import { useGeolocation } from './useGeolocation';
import { sendLocation } from '../api/tracking';
import { useAuth } from './useAuth';

export const useLocationSync = (isActive = false, intervalMs = 10000) => {
  const { latitude, longitude, error: geoError } = useGeolocation();
  const { isAuthenticated } = useAuth();
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, synced, error
  const lastSyncRef = useRef(0);

  useEffect(() => {
    if (!isActive || !isAuthenticated || geoError || !latitude || !longitude) {
      if (!isActive) setSyncStatus('idle');
      if (geoError) setSyncStatus('error');
      return;
    }

    const now = Date.now();
    if (now - lastSyncRef.current < intervalMs) {
      return;
    }

    const syncLocation = async () => {
      try {
        setSyncStatus('syncing');
        await sendLocation(latitude, longitude);
        setSyncStatus('synced');
        lastSyncRef.current = Date.now();
      } catch (err) {
        console.error('Failed to sync location:', err);
        setSyncStatus('error');
      }
    };

    syncLocation();

    // Set up interval for regular syncs even if location doesn't change
    const intervalId = setInterval(syncLocation, intervalMs);

    return () => clearInterval(intervalId);
  }, [latitude, longitude, isActive, isAuthenticated, geoError, intervalMs]);

  return { syncStatus, latitude, longitude, error: geoError };
};
