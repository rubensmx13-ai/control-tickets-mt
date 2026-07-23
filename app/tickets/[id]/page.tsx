"use client";

import { use } from "react";
import Link from "next/link";
import { useTickets } from "@/hooks/useTickets";

export default function DetalleTicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const { tickets, isLoaded } = useTickets();

  // Si la ruta capturada es "historial", prevenimos que busque un ticket
  if (resolvedParams.id === "historial") {
    return null;
  }

  const ticket = tickets.find(
    (t) => String(t.id).trim().toLowerCase() === String(resolvedParams.id).trim().toLowerCase()
  );

  if (!isLoaded) {
    return (
      <div className="p-10 text-center text-gray-500 font-medium">
        Cargando comprobante...
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="p-10 text-center space-y-4 max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow">
        <p className="text-red-500 font-semibold">
          El ticket solicitado no existe o fue eliminado.
        </p>
        <p className="text-xs text-gray-400">ID buscado: {resolvedParams.id}</p>
        <Link
          href="/tickets/historial"
          className="inline-block bg-blue-600 text-white text-xs px-4 py-2 rounded-lg font-medium shadow"
        >
          Volver al Historial
        </Link>
      </div>
    );
  }

  const handleImprimir = () => {
    window.print();
  };

  return (
    <main className="p-6 md:p-10 flex justify-center items-start min-h-screen">
      <div className="w-full max-w-md space-y-6">
        
        {/* Acciones de la UI (No se imprimen) */}
        <div className="flex justify-between items-center print:hidden">
          <Link
            href="/tickets/historial"
            className="text-xs font-semibold text-gray-600 hover:text-gray-900 bg-white border px-3 py-2 rounded-lg shadow-sm"
          >
            ← Volver al Historial
          </Link>
          <button
            onClick={handleImprimir}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition flex items-center gap-2"
          >
            <span>🖨️</span>
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Recibo del Ticket */}
        <div className="bg-white p-8 rounded-xl shadow border border-gray-200 print:shadow-none print:border-none print:p-0">
          <div className="text-center border-b border-dashed border-gray-300 pb-4 mb-4">
            <span className="text-3xl block mb-1">🚐</span>
            <h2 className="font-bold text-lg text-gray-900 uppercase tracking-wide">
              Transportes Aeropuerto MTY
            </h2>
            <p className="text-xs text-gray-500">Comprobante de Viaje</p>
          </div>

          <div className="space-y-3 text-sm text-gray-700 border-b border-dashed border-gray-300 pb-4 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Folio:</span>
              <span className="font-bold text-blue-600">{ticket.folio}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Fecha:</span>
              <span className="font-medium">
                {ticket.fecha || ticket.created_at?.split("T")[0]}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Operador:</span>
              <span className="font-medium">{ticket.operador || "Operador General"}</span>
            </div>
          </div>

          <div className="space-y-2 border-b border-dashed border-gray-300 pb-4 mb-4">
            <span className="text-xs text-gray-400 font-semibold uppercase block">Ruta</span>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-1 print:bg-transparent print:p-0 print:border-none">
              <p className="font-bold text-gray-800">{ticket.origen}</p>
              <p className="text-xs text-gray-400">destino a</p>
              <p className="font-bold text-gray-800">{ticket.destino}</p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="text-base font-bold text-gray-800">TOTAL PAGADO</span>
            <span className="text-2xl font-extrabold text-green-600">
              ${Number(ticket.precio).toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN
            </span>
          </div>

          <div className="mt-8 text-center text-xs text-gray-400 border-t border-gray-100 pt-4 print:mt-4">
            <p>¡Gracias por su preferencia!</p>
            <p className="text-[10px] mt-1">Aeropuerto Internacional de Monterrey</p>
          </div>
        </div>

      </div>
    </main>
  );
}