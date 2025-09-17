"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import react-leaflet parts client-side only
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const CircleMarker = dynamic(
  () => import("react-leaflet").then((m) => m.CircleMarker),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("react-leaflet").then((m) => m.Tooltip),
  { ssr: false }
);

export default function LiveMapClient() {
  const [users, setUsers] = useState([]);
  const [live, setLive] = useState(true);
  const [loading, setLoading] = useState(true);
  const [intervalMs, setIntervalMs] = useState(3000);

  const [L, setL] = useState(null); // نخزن leaflet بعد import
  const mapRef = useRef(null);

  // import leaflet only on client
  useEffect(() => {
    import("leaflet").then((leaflet) => {
      setL(leaflet);
    });
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/users", { cache: "no-store" });
      const data = await res.json().catch(() => null);
      const arr = Array.isArray(data) ? data : data?.data ?? data?.users ?? [];
      setUsers(arr);
    } catch (e) {
      // ignore transient errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      fetchUsers();
    }, intervalMs);
    return () => clearInterval(id);
  }, [fetchUsers, live, intervalMs]);

  const positions = useMemo(() => {
    return (users || [])
      .map((u) => ({
        id: u?._id ?? u?.id,
        name: u?.name || "Unknown",
        email: u?.email || "",
        lat: Number(u?.lastLocation?.lat),
        lng: Number(u?.lastLocation?.lng),
        updatedAt: u?.updatedAt,
      }))
      .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng));
  }, [users]);

  // Fit map to markers when positions change
  useEffect(() => {
    if (!L || !mapRef.current || positions.length === 0) return;
    const bounds = L.latLngBounds(positions.map((p) => [p.lat, p.lng]));
    mapRef.current.fitBounds(bounds, { padding: [40, 40] });
  }, [positions, L]);

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-sm text-gray-700">
            {loading ? "Loading..." : `${positions.length} active location(s)`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Live updates</label>
          <button
            onClick={() => setLive((v) => !v)}
            className={
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium " +
              (live
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300")
            }
          >
            {live ? "On" : "Off"}
          </button>

          <label className="ml-3 text-sm text-gray-600" htmlFor="interval">
            Interval
          </label>
          <select
            id="interval"
            value={intervalMs}
            onChange={(e) => setIntervalMs(Number(e.target.value))}
            className="rounded-md border border-gray-200 bg-white px-2 py-1 text-xs shadow-sm outline-none"
          >
            <option value={2000}>2s</option>
            <option value={3000}>3s</option>
            <option value={5000}>5s</option>
            <option value={10000}>10s</option>
          </select>
        </div>
      </div>

      <div className="h-[70vh] w-full overflow-hidden rounded-xl ring-1 ring-gray-200">
        <MapContainer
          center={[36.8, 10.17]} // Tunisia default
          zoom={6}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom
          whenCreated={(map) => {
            mapRef.current = map;
          }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {positions.map((p) => (
            <CircleMarker
              key={p.id || `${p.lat},${p.lng}`}
              center={[p.lat, p.lng]}
              radius={8}
              pathOptions={{
                color: "#4f46e5",
                fillColor: "#6366f1",
                fillOpacity: 0.7,
              }}
            >
              <Tooltip
                direction="top"
                offset={[0, -6]}
                opacity={1}
                permanent={false}
              >
                <div className="text-xs">
                  <div className="font-semibold text-gray-900">{p.name}</div>
                  <div className="text-gray-700">{p.email}</div>
                  {p.updatedAt && (
                    <div className="mt-1 text-[10px] text-gray-500">
                      Updated: {new Date(p.updatedAt).toLocaleString()}
                    </div>
                  )}
                </div>
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
