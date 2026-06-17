import { useState, useEffect } from 'react';

export const useGeolocation = (options = {}) => {
  const [state, setState] = useState({
    loading: true,
    latitude: null,
    longitude: null,
    accuracy: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((s) => ({
        ...s,
        loading: false,
        error: new Error('Geolocation is not supported by your browser'),
      }));
      return;
    }

    const handleSuccess = (position) => {
      setState({
        loading: false,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        error: null,
      });
    };

    const handleError = (error) => {
      setState((s) => ({
        ...s,
        loading: false,
        error,
      }));
    };

    const watchId = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000, ...options }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [options.enableHighAccuracy, options.maximumAge, options.timeout]);

  return state;
};
