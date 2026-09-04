"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import { useEffect, useMemo } from "react";
import { CATEGORY_META, CURRENT_LOCATION, type Store } from "@/lib/demo-lbs/data";

function storeIcon(color: string, highlighted: boolean) {
  const size = highlighted ? 34 : 24;
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:${size}px;height:${size}px;border-radius:50%;
        background:${color};
        border:3px solid #fff;
        box-shadow:0 2px 6px rgba(0,0,0,.30)${highlighted ? ",0 0 0 4px rgba(29,78,216,.35)" : ""};
        transition:all .15s ease;
      "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

const userIcon = L.divIcon({
  className: "",
  html: `
    <div style="position:relative;width:22px;height:22px;">
      <div style="position:absolute;inset:0;border-radius:50%;background:rgba(29,78,216,.18);transform:scale(1.9);"></div>
      <div style="position:absolute;inset:0;border-radius:50%;background:#1D4ED8;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35);"></div>
    </div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function FitToRadius({
  center,
  radius,
}: {
  center: [number, number];
  radius: number;
}) {
  const map = useMap();
  useEffect(() => {
    const id = setTimeout(() => {
      map.invalidateSize();
      const bounds = L.latLng(center).toBounds(radius * 2);
      map.fitBounds(bounds, { padding: [40, 40], animate: true });
    }, 60);
    return () => clearTimeout(id);
  }, [map, center, radius]);
  return null;
}

function AutoResize() {
  const map = useMap();
  useEffect(() => {
    const el = map.getContainer();
    map.invalidateSize();
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(el);
    return () => ro.disconnect();
  }, [map]);
  return null;
}

export default function MapExplore({
  stores,
  radiusMeters,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  stores: Store[];
  radiusMeters: number;
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const center = useMemo<[number, number]>(
    () => [CURRENT_LOCATION.lat, CURRENT_LOCATION.lng],
    [],
  );

  return (
    <MapContainer
      center={center}
      zoom={14}
      scrollWheelZoom
      className="h-full w-full"
      style={{ background: "#eef1f6" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <AutoResize />
      <FitToRadius center={center} radius={radiusMeters} />

      <Circle
        center={center}
        radius={radiusMeters}
        pathOptions={{
          color: "#1D4ED8",
          weight: 1.5,
          fillColor: "#1D4ED8",
          fillOpacity: 0.06,
        }}
      />
      <Marker position={center} icon={userIcon} />

      {stores.map((s) => {
        const highlighted = s.id === selectedId || s.id === hoveredId;
        return (
          <Marker
            key={s.id}
            position={[s.lat, s.lng]}
            icon={storeIcon(CATEGORY_META[s.category].solid, highlighted)}
            zIndexOffset={highlighted ? 1000 : 0}
            eventHandlers={{
              click: () => onSelect(s.id),
              mouseover: () => onHover(s.id),
              mouseout: () => onHover(null),
            }}
          />
        );
      })}
    </MapContainer>
  );
}
