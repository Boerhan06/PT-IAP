'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

interface InteractiveRouteMapProps {
  pickup: LatLngPoint;
  destination: LatLngPoint;
  onChangeDestination: (pt: LatLngPoint) => void;
  onRouteCalculated: (info: { distanceKm: number; durationMin: number; isRealRoute: boolean }) => void;
}

function haversineKm(a: LatLngPoint, b: LatLngPoint): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  return Math.max(1, Math.round(R * c * 1.32 * 10) / 10);
}

function createPinIcon(label: string, bgHex: string, borderHex: string, draggable = false) {
  return L.divIcon({
    className: 'ptiap-custom-pin',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);cursor:${draggable ? 'grab' : 'default'};">
        <div style="background:${bgHex};color:#FFFFFF;font-family:Inter,sans-serif;font-size:11px;font-weight:800;padding:4px 10px;border-radius:9999px;border:2px solid ${borderHex};box-shadow:0 6px 16px rgba(41,28,14,0.32);white-space:nowrap;display:flex;align-items:center;gap:5px;">
          <span style="width:7px;height:7px;border-radius:9999px;background:#E1D4C2;display:inline-block;"></span>
          <span>${label}</span>
        </div>
        <div style="width:2.5px;height:12px;background:${bgHex};"></div>
        <div style="width:10px;height:10px;border-radius:9999px;background:${bgHex};border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

export const InteractiveRouteMap: React.FC<InteractiveRouteMapProps> = ({
  pickup,
  destination,
  onChangeDestination,
  onRouteCalculated,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const pickupMarkerRef = useRef<L.Marker | null>(null);
  const destMarkerRef = useRef<L.Marker | null>(null);
  const routeCasingRef = useRef<L.Polyline | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);

  const onChangeDestinationRef = useRef(onChangeDestination);
  onChangeDestinationRef.current = onChangeDestination;

  const onRouteCalculatedRef = useRef(onRouteCalculated);
  onRouteCalculatedRef.current = onRouteCalculated;

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [(pickup.lat + destination.lat) / 2, (pickup.lng + destination.lng) / 2],
      zoom: 12,
      zoomControl: true,
    });

    // Crisp Google Maps road tiles (no API key needed)
    L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      attribution: '&copy; Google Maps',
    }).addTo(map);

    const pickupMarker = L.marker([pickup.lat, pickup.lng], {
      draggable: false,
      icon: createPinIcon('Jemput', '#291C0E', '#E1D4C2', false),
      zIndexOffset: 500,
    }).addTo(map);

    const destMarker = L.marker([destination.lat, destination.lng], {
      draggable: true,
      icon: createPinIcon('Tujuan', '#6E473B', '#FFFFFF', true),
      zIndexOffset: 600,
    }).addTo(map);

    destMarker.on('dragend', () => {
      const pos = destMarker.getLatLng();
      onChangeDestinationRef.current({ lat: pos.lat, lng: pos.lng });
    });

    // Click anywhere on map to move destination pin (Gojek-style quick tap)
    map.on('click', (e: L.LeafletMouseEvent) => {
      onChangeDestinationRef.current({ lat: e.latlng.lat, lng: e.latlng.lng });
    });

    mapRef.current = map;
    pickupMarkerRef.current = pickupMarker;
    destMarkerRef.current = destMarker;

    // Ensure map renders full height after modal animation
    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 380);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync marker positions & fetch real OSRM road route whenever coordinates change
  useEffect(() => {
    const map = mapRef.current;
    const pickupMarker = pickupMarkerRef.current;
    const destMarker = destMarkerRef.current;
    if (!map || !pickupMarker || !destMarker) return;

    pickupMarker.setLatLng([pickup.lat, pickup.lng]);
    destMarker.setLatLng([destination.lat, destination.lng]);

    // Instant fallback estimate while OSRM fetches
    const estKm = haversineKm(pickup, destination);
    const estMin = Math.max(10, Math.round(estKm * 2.1));
    onRouteCalculatedRef.current({ distanceKm: estKm, durationMin: estMin, isRealRoute: false });

    let cancelled = false;

    const fetchRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('OSRM failed');
        const json = await res.json();
        if (cancelled) return;

        const route = json?.routes?.[0];
        if (route?.geometry?.coordinates) {
          const latlngs: [number, number][] = route.geometry.coordinates.map(
            (c: [number, number]) => [c[1], c[0]]
          );

          if (routeCasingRef.current) routeCasingRef.current.remove();
          if (routeLineRef.current) routeLineRef.current.remove();

          routeCasingRef.current = L.polyline(latlngs, {
            color: '#FFFFFF',
            weight: 8,
            opacity: 0.9,
          }).addTo(map);

          routeLineRef.current = L.polyline(latlngs, {
            color: '#6E473B',
            weight: 4.5,
            opacity: 0.95,
          }).addTo(map);

          const bounds = L.latLngBounds(latlngs);
          map.fitBounds(bounds, { padding: [55, 55], maxZoom: 15 });

          const realKm = Math.max(0.5, Math.round((route.distance / 1000) * 10) / 10);
          const realMin = Math.max(5, Math.round(route.duration / 60));
          onRouteCalculatedRef.current({
            distanceKm: realKm,
            durationMin: realMin,
            isRealRoute: true,
          });
          return;
        }
      } catch {
        // Fallback straight dashed line if OSRM is unreachable
        if (cancelled) return;
        if (routeCasingRef.current) routeCasingRef.current.remove();
        if (routeLineRef.current) routeLineRef.current.remove();

        routeLineRef.current = L.polyline(
          [
            [pickup.lat, pickup.lng],
            [destination.lat, destination.lng],
          ],
          { color: '#6E473B', weight: 4, dashArray: '8 8', opacity: 0.85 }
        ).addTo(map);

        map.fitBounds(
          L.latLngBounds([
            [pickup.lat, pickup.lng],
            [destination.lat, destination.lng],
          ]),
          { padding: [60, 60], maxZoom: 15 }
        );
      }
    };

    fetchRoute();

    return () => {
      cancelled = true;
    };
  }, [pickup.lat, pickup.lng, destination.lat, destination.lng]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] z-0"
      style={{ background: '#FAF7F2' }}
    />
  );
};
