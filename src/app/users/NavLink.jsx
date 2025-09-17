"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={
        "flex items-center rounded-lg px-3 py-2 text-sm font-medium " +
        (active
          ? "bg-gray-900 text-white shadow-sm"
          : "text-gray-700 hover:bg-gray-100")
      }
    >
      {children}
    </Link>
  );
}