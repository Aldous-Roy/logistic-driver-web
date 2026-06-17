import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAttendance, checkIn, checkOut } from '../api/driver';
import toast from 'react-hot-toast';

export const useAttendanceLocal = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(() => {
    return localStorage.getItem('driver_checked_in') === 'true';
  });
  const [checkedInAt, setCheckedInAt] = useState(() => {
    return localStorage.getItem('driver_checked_in_at') || null;
  });

  const updateState = (active, time) => {
    setIsCheckedIn(active);
    setCheckedInAt(time);
    localStorage.setItem('driver_checked_in', String(active));
    if (time) {
      localStorage.setItem('driver_checked_in_at', time);
    } else {
      localStorage.removeItem('driver_checked_in_at');
    }
  };

  useQuery({
    queryKey: ['attendance'],
    queryFn: async () => {
      try {
        const data = await getAttendance();
        if (data?.data) {
          updateState(data.data.active, data.data.checkedInAt);
        }
        return data;
      } catch (err) {
        console.warn('Failed to fetch attendance from API, relying on local storage fallback', err);
        return null;
      }
    },
    refetchOnWindowFocus: false,
  });

  return { isCheckedIn, checkedInAt, updateState };
};

export const useCheckIn = (updateState) => {
  return useMutation({
    mutationFn: checkIn,
    onMutate: () => {
      const now = new Date().toISOString();
      updateState(true, now);
    },
    onSuccess: (data) => {
      toast.success('Successfully checked in');
      if (data?.data?.checkedInAt) {
        updateState(true, data.data.checkedInAt);
      }
    },
    onError: (error) => {
      const msg = error.response?.data?.data?.message || 'API check-in failed, but saved locally';
      toast.error(msg);
    }
  });
};

export const useCheckOut = (updateState) => {
  return useMutation({
    mutationFn: checkOut,
    onMutate: () => {
      updateState(false, null);
    },
    onSuccess: () => {
      toast.success('Successfully checked out');
    },
    onError: (error) => {
      const msg = error.response?.data?.data?.message || 'API check-out failed, but saved locally';
      toast.error(msg);
    }
  });
};
