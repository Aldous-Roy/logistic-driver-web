import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import { driverIcon } from './DriverMarker';
import { getStopIcon } from './StopMarker';
import L from 'leaflet';

// Helper component to auto-fit bounds
const MapBounds = ({ bounds }) => {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [bounds, map]);
  return null;
};

// Helper component to recenter when driver location changes significantly
const RecenterOnDriver = ({ lat, lng }) => {
  const map = useMap();
  const lastCenter = useRef({ lat, lng });

  useEffect(() => {
    if (!lat || !lng) return;
    const distance = map.distance([lat, lng], [lastCenter.current.lat, lastCenter.current.lng]);
    // Only auto-pan if driver moved more than 50 meters
    if (distance > 50) {
      // Don't forcefully change zoom, just pan
      map.panTo([lat, lng]);
      lastCenter.current = { lat, lng };
    }
  }, [lat, lng, map]);
  
  return null;
};

export const MapView = ({ driverLat, driverLng, routePolylineCoords = [], stops = [] }) => {
  const defaultCenter = [12.9716, 77.5946]; // Default to Bangalore
  const center = driverLat && driverLng ? [driverLat, driverLng] : defaultCenter;

  // Calculate bounds to include driver + route + stops
  let bounds = null;
  const points = [];
  
  if (driverLat && driverLng) points.push([driverLat, driverLng]);
  if (routePolylineCoords.length > 0) points.push(...routePolylineCoords);
  stops.forEach(stop => {
    if (stop.latitude && stop.longitude) {
      points.push([stop.latitude, stop.longitude]);
    }
  });

  if (points.length > 0) {
    bounds = L.latLngBounds(points);
  }

  return (
    <div className="h-full w-full min-h-[400px] rounded-xl overflow-hidden border border-[var(--border-color)] relative z-0">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {bounds && <MapBounds bounds={bounds} />}
        {driverLat && driverLng && <RecenterOnDriver lat={driverLat} lng={driverLng} />}

        {/* Route Polyline */}
        {routePolylineCoords.length > 0 && (
          <Polyline 
            positions={routePolylineCoords} 
            color="#3b82f6" 
            weight={4} 
            opacity={0.8}
            lineJoin="round"
          />
        )}

        {/* Stop Markers */}
        {stops.map((stop) => {
          if (!stop.latitude || !stop.longitude) return null;
          return (
            <Marker 
              key={stop.orderId || stop.id} 
              position={[stop.latitude, stop.longitude]}
              icon={getStopIcon(stop.status, stop.sequenceNumber)}
            >
              <Popup className="custom-popup">
                <div className="p-1">
                  <p className="font-bold mb-1">Stop {stop.sequenceNumber}</p>
                  <p className="text-sm">{stop.customerName}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate max-w-[200px]">{stop.deliveryAddress}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Driver Marker */}
        {driverLat && driverLng && (
          <Marker position={[driverLat, driverLng]} icon={driverIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};
