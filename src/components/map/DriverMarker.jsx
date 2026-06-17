import { Icon } from 'leaflet';
import driverIconUrl from 'leaflet/dist/images/marker-icon.png';
import driverShadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Create a custom pulsing dot for the driver using divIcon
import L from 'leaflet';

export const driverIcon = L.divIcon({
  className: 'custom-driver-marker',
  html: `<div class="relative flex h-6 w-6 items-center justify-center">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-blue-600 border-2 border-white shadow-sm"></span>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});
