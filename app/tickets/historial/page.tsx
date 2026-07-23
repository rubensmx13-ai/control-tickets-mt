"use client";

import { useState } from "react";
import { useTickets } from "@/hooks/useTickets";
import ListaTickets from "@/components/tickets/ListaTickets";
import { exportarTicketsAExcel } from "@/utils/exportToExcel";

export default function HistorialPage() {
  const { tickets, isLoaded, eliminarTicket } = useTickets();
  const [busqueda, setBusqueda] = useState("");

  const ticketsFiltrados = tickets.filter((ticket) => {
    const termino = busqueda.toLowerCase().trim();
    if (!termino) return true;

    return (
      ticket.folio?.toLowerCase().includes(termino) ||
      ticket.origen?.toLowerCase().includes(termino) ||
      ticket.destino?.toLowerCase().includes(termino) ||
      ticket.operador?.toLowerCase().includes(termino)
    );
  });

  if (!isLoaded) {
    return (
      <div className="p-10 text-center text-gray-500 font-medium">
        Cargando historial de tickets...
      </div>
    );
  }

  return (
    <main className="p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Encabezado con Botón de Exportación */}
        <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              📋 Historial Completo de Tickets
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Consulta, busca y gestiona el registro de todos los servicios.
            </p>
          </div>

          <button
            onClick={() => exportarTicketsAExcel(ticketsFiltrados, "Historial_Tickets_MTY")}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm transition"
          >
            <span>📊</span>
            <span>Exportar a Excel</span>
          </button>
        </div>

        {/* Buscador */}
        <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3 border border-gray-100">
          <span className="text-xl pl-2">🔍</span>
          <input
            type="text"
            placeholder="Buscar por folio, origen, destino u operador..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full p-2 text-sm text-gray-800 focus:outline-none"
          />
          {busqueda && (
            <button
              onClick={() => setBusqueda("")}
              className="text-xs text-gray-400 hover:text-gray-600 px-2 font-semibold"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Listado de Tickets */}
        <ListaTickets tickets={ticketsFiltrados} onEliminarTicket={eliminarTicket} />

      </div>
    </main>
  );
}