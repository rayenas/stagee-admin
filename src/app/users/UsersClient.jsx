"use client";

import { useMemo, useState } from "react";
import UserCard from "./UserCard";

export default function UsersClient({ users }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("updated_desc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = Array.isArray(users) ? [...users] : [];

    if (q) {
      arr = arr.filter((u) => {
        const name = String(u?.name || "").toLowerCase();
        const email = String(u?.email || "").toLowerCase();
        const id = String(u?._id || "").toLowerCase();
        return name.includes(q) || email.includes(q) || id.includes(q);
      });
    }

    const byName = (a, b) =>
      String(a?.name || "").localeCompare(String(b?.name || ""), undefined, {
        sensitivity: "base",
      });
    const byUpdatedDesc = (a, b) =>
      new Date(b?.updatedAt || 0).getTime() - new Date(a?.updatedAt || 0).getTime();

    switch (sort) {
      case "name_asc":
        arr.sort(byName);
        break;
      case "name_desc":
        arr.sort((a, b) => byName(b, a));
        break;
      case "updated_desc":
      default:
        arr.sort(byUpdatedDesc);
    }

    return arr;
  }, [users, query, sort]);

  return (
    <>
      <div className="mb-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
          >
            <path
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m15.5 15.5-3.25-3.25m1-3.75a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"
            />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or ID"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 pl-9 text-sm shadow-sm outline-none ring-0 placeholder:text-gray-400 focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-gray-600">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
          >
            <option value="updated_desc">Recently updated</option>
            <option value="name_asc">Name (A → Z)</option>
            <option value="name_desc">Name (Z → A)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center">
          <div className="mb-2 text-lg font-semibold text-gray-900">
            No matching users
          </div>
          <p className="text-sm text-gray-600">
            Try a different search or clear the filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((u, idx) => (
            <UserCard key={u?._id ?? idx} user={u} />
          ))}
        </div>
      )}
    </>
  );
}