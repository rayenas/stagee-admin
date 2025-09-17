"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

function getInitials(nameOrEmail) {
  const base = String(nameOrEmail || "").trim().replace(/\s+/g, " ");
  if (!base) return "U";
  const parts = base.split(" ");
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  const initials = (first + last).toUpperCase();
  return initials || (String(nameOrEmail)[0] || "U").toUpperCase();
}

function timeAgo(input) {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) return "Unknown";
  const diff = Date.now() - date.getTime();
  const seconds = Math.max(1, Math.floor(diff / 1000));
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];
  for (const [name, sec] of units) {
    if (seconds >= sec) {
      const val = Math.floor(seconds / sec);
      return `${val} ${name}${val > 1 ? "s" : ""} ago`;
    }
  }
  return "just now";
}

function formatCoords(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

export default function UserCard({ user }) {
  const router = useRouter();
  const name = user?.name || "Unknown";
  const email = user?.email || "—";
  const id = user?._id || "—";
  const lat = Number(user?.lastLocation?.lat);
  const lng = Number(user?.lastLocation?.lng);
  const hasLoc = Number.isFinite(lat) && Number.isFinite(lng);
  const coordsLabel = useMemo(() => formatCoords(lat, lng), [lat, lng]);
  const initials = getInitials(name || email);
  const updatedLabel = timeAgo(user?.updatedAt);

  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  const onEdit = () => {
    router.push(`/users/${id}`);
  };

  const onDelete = async () => {
    if (!id || deleting) return;
    const ok = window.confirm("Are you sure you want to delete this user?");
    if (!ok) return;
    try {
      setDeleting(true);
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to delete");
      }
      router.refresh();
    } catch (e) {
      alert(`Delete failed: ${e?.message || "Unknown error"}`);
    } finally {
      setDeleting(false);
    }
  };

  const mapHref = hasLoc ? `https://www.google.com/maps?q=${lat},${lng}` : null;

  return (
    <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="relative h-12 w-12 shrink-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold">
            {initials}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-gray-900">
                {name}
              </h3>
              <div className="mt-1 flex items-center gap-2">
                <a
                  href={`mailto:${email}`}
                  className="truncate text-sm text-gray-600 hover:underline"
                  title={email}
                >
                  {email}
                </a>
                {email && (
                  <button
                    onClick={onCopy}
                    className="rounded-md border border-gray-200 px-2 py-0.5 text-xs text-gray-700 hover:bg-gray-50"
                    title="Copy email"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                )}
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-gray-100 text-gray-700 ring-1 ring-gray-200 px-2 py-0.5 text-xs font-medium">
              Updated {updatedLabel}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-gray-500">ID:</span>
            <code className="rounded bg-gray-50 px-1 py-0.5 text-gray-700 ring-1 ring-gray-200">
              {String(id)}
            </code>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {hasLoc ? (
              <>
                <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 px-2 py-0.5 text-xs font-medium">
                  Location: {coordsLabel}
                </span>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg bg-black px-2.5 py-1.5 text-xs font-medium text-white hover:bg-gray-800"
                >
                  View on Map
                </a>
              </>
            ) : (
              <span className="inline-flex items-center rounded-full bg-gray-100 text-gray-700 ring-1 ring-gray-200 px-2 py-0.5 text-xs font-medium">
                No location
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={onEdit}
              className="inline-flex items-center rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              Edit
            </button>
            <button
              onClick={onDelete}
              disabled={deleting}
              className="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}