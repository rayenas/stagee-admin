"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateUserClient() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [showPwd, setShowPwd] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage({ type: "error", text: "Name, email, and password are required." });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        password: password, // backend should hash it
        ...(lat !== "" && lng !== ""
          ? { lastLocation: { lat: Number(lat), lng: Number(lng) } }
          : {}),
      };

      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to create user");
      }

      setMessage({ type: "success", text: "User created successfully." });
      router.push("/users");
      router.refresh();
    } catch (e) {
      setMessage({ type: "error", text: e?.message || "Create failed" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">New User</h2>
      <p className="mt-1 text-sm text-gray-600">
        Enter user information. Location fields are optional.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="Rayen"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="rayen@gmail.com"
            type="email"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
          <div className="flex">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-l-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
              placeholder="••••••••"
              type={showPwd ? "text" : "password"}
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="rounded-r-lg border border-l-0 border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 hover:bg-gray-100"
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="sm:col-span-1"></div>

        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Latitude (optional)</label>
          <input
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="36.7330"
            inputMode="decimal"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="mb-1 block text-sm font-medium text-gray-700">Longitude (optional)</label>
          <input
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
            placeholder="9.1717"
            inputMode="decimal"
          />
        </div>

        <div className="sm:col-span-2 mt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
          >
            {saving ? "Creating..." : "Create user"}
          </button>
          <a
            href="/users"
            className="inline-flex items-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            Cancel
          </a>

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