"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const enlaces = [
    { nombre: "🏠 Inicio", ruta: "/" },
    { nombre: "📋 Historial", ruta: "/tickets/historial" },
    { nombre: "📈 Reportes", ruta: "/reportes" },
    { nombre: "🔒 Cierre de Caja", ruta: "/cierre-caja" },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 print:hidden">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Logo / Título */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🚐</span>
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            Control Tickets MTY
          </span>
        </Link>

        {/* Botones de Navegación */}
        <div className="flex flex-wrap gap-2">
          {enlaces.map((item) => {
            const isActive = pathname === item.ruta;

            return (
              <Link
                key={item.ruta}
                href={item.ruta}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {item.nombre}
              </Link>
            );
          })}
        </div>

      </div>
    </header>
  );
}