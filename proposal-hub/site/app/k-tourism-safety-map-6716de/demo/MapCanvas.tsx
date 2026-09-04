"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { gradeMeta, type Point } from "./data";

function popupHtml(p: Point) {
  const m = gradeMeta(p.grade);
  const stars = Math.round(p.score / 20);
  const starHtml = Array.from({ length: 5 })
    .map((_, i) => `<span style="color:${i < stars ? "#F59E0B" : "#d1d5db"}">★</span>`)
    .join("");
  return `
    <div style="min-width:190px;font-family:Pretendard,sans-serif">
      <div style="font-weight:700;font-size:14px;color:#0f172a">${p.name}</div>
      <div style="font-size:11px;color:#64748b;margin-top:2px">${p.region} · ${p.category}${p.uploaded ? " · <b style='color:#2563EB'>신규 업로드</b>" : ""}</div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:6px">
        <span style="font-size:13px;letter-spacing:1px">${starHtml}</span>
        <span style="font-size:10px;font-weight:700;color:#fff;background:${m.color};border-radius:999px;padding:2px 7px">${m.label}</span>
      </div>
      <div style="font-size:11px;color:#475569;background:#f1f5f9;border-radius:4px;padding:6px 8px;margin-top:6px;line-height:1.4">“${p.comment}”</div>
      <div style="font-size:10px;color:#94a3b8;margin-top:5px">모니터링 점수 ${p.score} / 100</div>
    </div>`;
}

export default function MapCanvas({
  points,
  selectedId,
  onSelect,
}: {
  points: Point[];
  selectedId: string | null;
  onSelect: (p: Point) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.CircleMarker>>({});

  // init once
  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;
    const map = L.map(containerRef.current, { center: [36.3, 127.8], zoom: 7, scrollWheelZoom: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 18,
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  // redraw markers on points change
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();
    markersRef.current = {};
    points.forEach((p) => {
      const m = gradeMeta(p.grade);
      const marker = L.circleMarker([p.lat, p.lng], {
        radius: p.uploaded ? 9 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: m.color,
        fillOpacity: 0.92,
      });
      marker.bindPopup(popupHtml(p));
      marker.on("click", () => onSelect(p));
      marker.addTo(layer);
      markersRef.current[p.id] = marker;
    });
  }, [points, onSelect]);

  // fly to + open popup on selection
  useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const marker = markersRef.current[selectedId];
    if (marker) {
      mapRef.current.flyTo(marker.getLatLng(), Math.max(mapRef.current.getZoom(), 11), { duration: 0.6 });
      marker.openPopup();
    }
  }, [selectedId]);

  return <div ref={containerRef} className="h-full w-full" style={{ background: "#e5eaf0" }} />;
}
