import LiveMapClient from "./LiveMapClient";

export const metadata = {
  title: "Users Live Map",
  description: "Real-time map of all users",
};

export default function UsersMapPage() {
  return (
    <>
      <a href="/users" className="text-sm text-gray-600 hover:underline">
        ← Back to Users
      </a>

      <header className="mt-4">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Live Map
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          View all users’ locations updating in real time.
        </p>
      </header>

      <section className="mt-6">
        <LiveMapClient />
      </section>
    </>
  );
}