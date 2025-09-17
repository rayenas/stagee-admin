export const metadata = {
  title: "Users",
  description: "List of users",
};

async function getUsers() {
  const res = await fetch("https://0318ab05abce.ngrok-free.app/api/users", {
    cache: "no-store",
    headers: { "ngrok-skip-browser-warning": "true" }, // bypass ngrok warning <mcreference link="https://0318ab05abce.ngrok-free.app/api/users/:id" index="0">0</mcreference>
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch users: ${res.status} ${res.statusText}`);
  }

  const data = await res.json().catch(() => null);
  return Array.isArray(data) ? data : data?.data ?? data?.users ?? [];
}

function formatCount(n) {
  return new Intl.NumberFormat().format(n);
}

function hasLocation(u) {
  const lat = Number(u?.lastLocation?.lat);
  const lng = Number(u?.lastLocation?.lng);
  return Number.isFinite(lat) && Number.isFinite(lng);
}

export default async function UsersPage() {
  const users = await getUsers();
  const total = users.length;
  const withLocation = users.filter(hasLocation).length;

  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Users
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Browse, edit, or delete users.
        </p>

        <div className="mt-4 flex gap-3 justify-end">
          <a
            href="/users/map"
            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Live Map
          </a>
          <a
            href="/users/new"
            className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            + Create User
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
            <div className="text-xs text-gray-500">Total</div>
            <div className="mt-1 text-xl font-semibold text-gray-900">
              {formatCount(total)}
            </div>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
            <div className="text-xs text-gray-500">With Location</div>
            <div className="mt-1 text-xl font-semibold text-gray-900">
              {formatCount(withLocation)}
            </div>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
            <div className="text-xs text-gray-500">Without Location</div>
            <div className="mt-1 text-xl font-semibold text-gray-900">
              {formatCount(total - withLocation)}
            </div>
          </div>
        </div>
      </header>

      <UsersClient users={users} />
    </>
  );
}

import UsersClient from "./UsersClient";