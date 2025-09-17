"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditUserClient({ user }) {
  const router = useRouter();
  const id = user?._id;

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [lat, setLat] = useState(
    Number.isFinite(Number(user?.lastLocation?.lat)) ? String(user.lastLocation.lat) : ""
  );
  const [lng, setLng] = useState(
    Number.isFinite(Number(user?.lastLocation?.lng)) ? String(user.lastLocation.lng) : ""
  );

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const payload = {
        name,
        email,
        lastLocation:
          lat !== "" && lng !== ""
            ? { lat: Number(lat), lng: Number(lng) }
            : undefined,
      };
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to update");
      }
      setMessage({ type: "success", text: "User updated successfully." });
      router.refresh();
    } catch (e) {
      setMessage({ type: "error", text: e?.message || "Update failed" });
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (deleting) return;
    const ok = window.confirm("Are you sure you want to delete this user?");
    if (!ok) return;
    try {
      setDeleting(true);
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to delete");
      }
      router.push("/users");
      router.refresh();
    } catch (e) {
      setMessage({ type: "error", text: e?.message || "Delete failed" });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">Edit User</h2>
      <p className="mt-1 text-sm text-gray-600">
        Update basic information and last known location.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="Name"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="Email"
            type="email"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Latitude</label>
          <input
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="36.7"
            inputMode="decimal"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Longitude</label>
          <input
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="9.17"
            inputMode="decimal"
          />
        </div>

        <div className="sm:col-span-2 mt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete user"}
          </button>

          {message && (
            <span
              className={
                "ml-2 text-sm " +
                (message.type === "success" ? "text-emerald-700" : "text-red-600")
              }
            >
              {message.text}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}