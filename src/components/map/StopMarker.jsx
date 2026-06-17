import L from 'leaflet';
import { StopStatus } from '../../utils/constants';

export const getStopIcon = (status, sequence) => {
  let bgColor = '#64748b'; // slate-500 (PENDING)
  
  if (status === StopStatus.ROUTED) bgColor = '#3b82f6'; // blue-500
  if (status === StopStatus.OUT_FOR_DELIVERY) bgColor = '#eab308'; // yellow-500
  if (status === StopStatus.DELIVERED) bgColor = '#22c55e'; // green-500
  if (status === StopStatus.FAILED) bgColor = '#ef4444'; // red-500

  return L.divIcon({
    className: 'custom-stop-marker',
    html: `<div style="background-color: ${bgColor};" class="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shadow-md border-2 border-white">
            ${sequence}
          </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};
