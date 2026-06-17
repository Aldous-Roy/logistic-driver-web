import { decode } from '@googlemaps/polyline-codec';

/**
 * Decodes an encoded polyline string into an array of [lat, lng] coordinates
 * suitable for react-leaflet's Polyline component.
 */
export const decodePolyline = (encoded) => {
  if (!encoded) return [];
  try {
    const decoded = decode(encoded, 5); // 5 is standard precision
    return decoded.map(([lat, lng]) => [lat, lng]);
  } catch (err) {
    console.error('Failed to decode polyline:', err);
    return [];
  }
};
