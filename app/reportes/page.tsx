"use client";

import { useState } from "react";
import { useTickets } from "@/hooks/useTickets";

type RangoTiempo = "hoy" | "semana" | "mes" | "anio" | "todos";

export default function ReportesPage() {
  const { tickets, isLoaded } = useTickets();
  const [rango, setRango] = useState<RangoTiempo>("todos");

  // Filtrado de tickets por rango de fecha
  const ticketsFiltrados = tickets.filter((t) => {
    if (!t.fecha && !t.created_at) return true;
    
    const fechaTicket = new Date(t.fecha || t.created_at);
    const ahora = new Date();

    if (rango === "hoy") {
      return fechaTicket.toDateString() === ahora.toDateString();
    }

    if (rango === "semana") {
      const haceSieteDias = new Date();
      haceSieteDias.setDate(ahora.getDate() - 7);
      return fechaTicket >= haceSieteDias;
    }

    if (rango === "mes") {
      return (
        fechaTicket.getMonth() === ahora.getMonth() &&
        fechaTicket.getFullYear() === ahora.getFullYear()
      );
    }

    if (rango === "anio") {
      return fechaTicket.getFullYear() === ahora.getFullYear();
    }

    return true; // "todos"
  });

  // Cálculos dinámicos según el rango seleccionado
  const totalGanado = ticketsFiltrados.reduce((acc, t) => acc + Number(t.precio), 0);
  const totalTickets = ticketsFiltrados.length;
  const promedioPorTicket = totalTickets > 0 ? totalGanado / totalTickets : 0;

  // Cálculo de la ruta más concurrida en el rango seleccionado
  const contadorRutas: { [key: string]: number } = {};
  ticketsFiltrados.forEach((t) => {
    const ruta = `${t.origen} → ${t.destino}`;
    contadorRutas[ruta] = (contadorRutas[ruta] || 0) + 1;
  });

  let rutaMasConcurrida = "Sin datos en este rango";
  let maxViajes = 0;

  Object.entries(contadorRutas).forEach(([ruta, cantidad]) => {
    if (cantidad > maxViajes) {
      maxViajes = cantidad;
      rutaMasConcurrida = ruta;
    }
  });

  if (!isLoaded) {
    return (
      <div className="p-10 text-center text-gray-500">
        Cargando reportes y estadísticas...
      </div>
    );
  }

  return (
    <main className="p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header con Select de Rango de Tiempo */}
        <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              📈 Reportes y Métricas Operativas
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Filtra y analiza los ingresos por período de tiempo.
            </p>
          </div>

          {/* Botones de Rango */}
          <div className="flex flex-wrap gap-2 bg-gray-100 p-1.5 rounded-lg border border-gray-200">
            {(["todos", "hoy", "semana", "mes", "anio"] as RangoTiempo[]).map((r) => {
              const etiquetas: Record<RangoTiempo, string> = {
                todos: "Todo",
                hoy: "Hoy",
                semana: "7 días",
                mes: "Este Mes",
                anio: "Este Año",
              };

              return (
                <button
                  key={r}
                  onClick={() => setRango(r)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                    rango === r
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {etiquetas[r]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tarjetas de Métricas Clave (KPIs) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* KPI 1: Total Recaudado */}
          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500">
            <span className="text-xs text-gray-500 uppercase font-semibold block">
              Total Ganado
            </span>
            <span className="text-3xl font-extrabold text-gray-900 mt-2 block">
              ${totalGanado.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
            </span>
            <span className="text-xs text-green-600 mt-1 block font-medium">
              Filtro: {rango.toUpperCase()}
            </span>
          </div>

          {/* KPI 2: Total de Viajes */}
          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-blue-500">
            <span className="text-xs text-gray-500 uppercase font-semibold block">
              Tickets Emitidos
            </span>
            <span className="text-3xl font-extrabold text-gray-900 mt-2 block">
              {totalTickets}
            </span>
            <span className="text-xs text-blue-600 mt-1 block font-medium">
              {totalTickets === 1 ? "1 viaje realizado" : `${totalTickets} viajes realizados`}
            </span>
          </div>

          {/* KPI 3: Promedio por Ticket */}
          <div className="bg-white p-6 rounded-xl shadow border-l-4 border-purple-500">
            <span className="text-xs text-gray-500 uppercase font-semibold block">
              Promedio por Viaje
            </span>
            <span className="text-3xl font-extrabold text-gray-900 mt-2 block">
              ${promedioPorTicket.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
            </span>
            <span className="text-xs text-purple-600 mt-1 block font-medium">
              Ingreso medio por boleto
            </span>
          </div>

        </div>

        {/* Resumen Destacado */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            🏆 Ruta Más Utilizada en este Período
          </h2>
          {totalTickets > 0 ? (
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
              <span className="font-semibold text-gray-800 text-base">
                {rutaMasConcurrida}
              </span>
              <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1.5 rounded-full font-bold">
                {maxViajes} {maxViajes === 1 ? "viaje" : "viajes"}
              </span>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              No hay viajes registrados en el rango de tiempo seleccionado.
            </p>
          )}
        </div>

      </div>
    </main>
  );
}