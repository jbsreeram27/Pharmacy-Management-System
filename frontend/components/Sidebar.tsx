"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/medicines", label: "Medicines", icon: "💊" },
  { href: "/suppliers", label: "Suppliers", icon: "🏢" },
  { href: "/sales", label: "Sales", icon: "🧾" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 bg-slate-900 text-slate-100 min-h-screen p-4">
      <div className="flex items-center gap-2 px-2 py-4 mb-4 border-b border-slate-700">
        <span className="text-2xl">💊</span>
        <div>
          <h1 className="font-bold leading-tight">PharmaCare</h1>
          <p className="text-xs text-slate-400">Management System</p>
        </div>
      </div>
      <nav className="space-y-1">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-emerald-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
