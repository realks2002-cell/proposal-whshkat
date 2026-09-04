"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import { useEffect, useMemo, useRef } from "react";

const pinIcon = L.divIcon({
  className: "",
  html: `
    <div style="transform:translate(-50%,-100%);">
      <div style="
        width:26px;height:26px;border-radius:50% 50% 50% 0;
        background:#1D4ED8;border:3px solid #fff;
        box-shadow:0 3px 8px rgba(0,0,0,.35);
        transform:rotate(-45deg);
        cursor:grab;
      "></div>
    </div>`,
  iconSize: [26, 26],
  iconAnchor: [0, 0],
});

function Recenter({ coord }: { coord: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(coord, Math.max(map.getZoom(), 16), { animate: true });
  }, [map, coord]);
  return null;
}

export default function MapPicker({
  coord,
  onChange,
}: {
  coord: { lat: number; lng: number };
  onChange: (lat: number, lng: number) => void;
}) {
  const pos = useMemo<[number, number]>(() => [coord.lat, coord.lng], [coord]);
  const markerRef = useRef<L.Marker | null>(null);

  return (
    <MapContainer
      center={pos}
      zoom={16}
      scrollWheelZoom
      className="h-full w-full"
      style={{ background: "#eef1f6" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Recenter coord={pos} />
      <Marker
        position={pos}
        icon={pinIcon}
        draggable
        ref={markerRef}
        eventHandlers={{
          dragend: () => {
            const m = markerRef.current;
            if (!m) return;
            const ll = m.getLatLng();
            onChange(ll.lat, ll.lng);
          },
        }}
      />
    </MapContainer>
  );
}
