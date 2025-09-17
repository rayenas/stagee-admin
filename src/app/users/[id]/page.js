import EditUserClient from "./EditUserClient";

export const dynamic = "force-dynamic";

async function getUser(id) {
  const res = await fetch(`https://0318ab05abce.ngrok-free.app/api/users/${id}`, {
    cache: "no-store",
    headers: { "ngrok-skip-browser-warning": "true" }, // bypass ngrok warning <mcreference link="https://0318ab05abce.ngrok-free.app/api/users/:id" index="0">0</mcreference>
  });
  if (!res.ok) throw new Error(`Failed to load user: ${res.status} ${res.statusText}`);
  const data = await res.json().catch(() => null);
  // Accept either object directly or { data } or { user }
  return data && !data.data && !data.user ? data : data?.data ?? data?.user ?? null;
}

export default async function UserDetailPage({ params }) {
  const user = await getUser(params.id);
  const id = user?._id ?? params.id;

  return (
    <>
      <a href="/users" className="text-sm text-gray-600 hover:underline">
        ← Back to Users
      </a>

      <header className="mt-4 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-lg font-semibold">
          {(user?.name?.[0] || user?.email?.[0] || "U").toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            {user?.name || "Unknown"}
          </h1>
          <p className="text-sm text-gray-600">{user?.email || "—"}</p>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="text-xs text-gray-500">User ID</div>
          <div className="mt-1 break-all font-mono text-sm text-gray-900">
            {String(id)}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="text-xs text-gray-500">Last Location</div>
          <div className="mt-1 text-sm text-gray-900">
            {Number.isFinite(Number(user?.lastLocation?.lat)) &&
            Number.isFinite(Number(user?.lastLocation?.lng)) ? (
              <>
                {Number(user.lastLocation.lat).toFixed(4)},{" "}
                {Number(user.lastLocation.lng).toFixed(4)}{" "}
                <a
                  className="ml-2 inline-flex items-center rounded-md bg-black px-2 py-1 text-xs font-medium text-white hover:bg-gray-800"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.google.com/maps?q=${user.lastLocation.lat},${user.lastLocation.lng}`}
                >
                  Open Map
                </a>
              </>
            ) : (
              "—"
            )}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <EditUserClient user={user} />
      </section>
    </>
  );
}