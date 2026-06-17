import { format, parseISO } from 'date-fns';

export const formatDistance = (km) => {
  if (km == null) return '-';
  return `${Number(km).toFixed(1)} km`;
};

export const formatTime = (isoString) => {
  if (!isoString) return '-';
  return format(parseISO(isoString), 'hh:mm a');
};

export const formatDate = (isoString) => {
  if (!isoString) return '-';
  return format(parseISO(isoString), 'MMM d, yyyy');
};

export const formatDuration = (mins) => {
  if (mins == null) return '-';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0) {
    return `${h}h ${m}m`;
  }
  return `${m}m`;
};
