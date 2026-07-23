"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/", icon: "📊" },
    { name: "Historial", href: "/tickets/historial", icon: "📋" },
    { name: "Reportes", href: "/reportes", icon: "📈" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col justify-between">
      <div>
        {/* Logo / Encabezado del Sistema */}
        <div className="flex items-center gap-3 px-2 py-4 border-b border-slate-800 mb-6">
          <span className="text-2xl">🚐</span>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-white uppercase">Control Tickets</h1>
            <p className="text-xs text-slate-400">Aeropuerto MTY</p>
          </div>
        </div>

        {/* Menú de Navegación */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer del Sidebar */}
      <div className="px-2 py-4 border-t border-slate-800 text-xs text-slate-500">
        v1.0.0 — Modo Local
      </div>
    </aside>
  );
}