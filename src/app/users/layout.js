import Link from "next/link";
import NavLink from "./NavLink";

export const metadata = {
  title: "Users · Admin Dashboard",
  description: "Manage users, locations, and live map.",
};

export default function UsersLayout({ children }) {
  const nav = [
    { href: "/users", label: "Users", icon: "👥" },
    { href: "/users/new", label: "Create User", icon: "➕" },
    { href: "/users/map", label: "Live Map", icon: "🗺️" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex gap-6 py-6">
          {/* Sidebar (desktop) */}
          <aside className="sticky top-6 hidden h-[calc(100vh-48px)] w-64 shrink-0 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm lg:block">
            <div className="mb-4 px-2">
              <Link
                href="/users"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-800"
              >
                <span className="text-base">⚙️</span>
                Admin
              </Link>
            </div>

            <nav className="mt-4 space-y-1">
              {nav.map((n) => (
                <NavLink key={n.href} href={n.href}>
                  <span className="mr-2">{n.icon}</span>
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-6 rounded-lg bg-gray-50 p-3 text-xs text-gray-600 ring-1 ring-gray-200">
              Manage users, view live locations, and keep your data up to date.
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1">
            {/* Mobile top nav */}
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <Link
                href="/users"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-800"
              >
                <span className="text-base">⚙️</span>
                Admin
              </Link>
              <div className="flex items-center gap-2">
                {nav.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-800 hover:bg-gray-50"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}