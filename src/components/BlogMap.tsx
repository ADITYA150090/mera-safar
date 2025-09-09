"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

// Extend Leaflet Icon.Default type safely
declare module "leaflet" {
  interface IconDefault {
    _getIconUrl?: () => string;
  }
}

// ✅ Safe fix for marker icons without using `any`
if ((L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string })._getIconUrl) {
  delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string })._getIconUrl;
}

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapPin {
  id: string;
  title: string;
  lat: number;
  lng: number;
}

interface MapProps {
  pins: MapPin[];
}

// Auto-fit bounds component
function FitBounds({ pins }: { pins: MapPin[] }) {
  const map = useMap();

  useEffect(() => {
    if (pins.length > 0) {
      const bounds = L.latLngBounds(pins.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [pins, map]);

  return null;
}

export default function BlogMap({ pins }: MapProps) {
  if (!pins || pins.length === 0) return null;

  return (
    <MapContainer
      center={[pins[0].lat, pins[0].lng]} // initial fallback
      zoom={6}
      scrollWheelZoom
      className="w-full h-[400px] rounded-lg shadow-lg my-4"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      {pins.map((pin) => (
        <Marker key={pin.id} position={[pin.lat, pin.lng]}>
          <Popup>{pin.title}</Popup>
        </Marker>
      ))}
      <FitBounds pins={pins} />
    </MapContainer>
  );
}
