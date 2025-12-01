"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tasks", label: "Tasks" },
  { href: "/schedule", label: "Schedule" },
  { href: "/settings", label: "Settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white/90 px-6 py-8 backdrop-blur">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-[#a855f7] to-[#2563eb] text-white shadow-lg">
          <span className="text-sm font-semibold">AI</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">AssistAI (TBD)</p>
          <p className="text-xs text-slate-500">Your study copilot</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-linear-to-r from-[#a855f7]/15 to-[#2563eb]/15 text-purple-700 shadow-inner"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-linear-to-r from-[#a855f7] to-[#2563eb]" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
