"use client";

import Link from "next/link";
import { Ticket } from "@/types/ticket";

interface ListaTicketsProps {
  tickets: Ticket[];
  onEliminarTicket?: (id: string) => void;
}

export default function ListaTickets({ tickets, onEliminarTicket }: ListaTicketsProps) {
  if (tickets.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <p className="text-gray-500">No hay tickets registrados aún.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-gray-800">
          Tickets Registrados ({tickets.length})
        </h2>
      </div>

      <div className="space-y-3">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:bg-gray-50 transition"
          >
            <div>
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-md font-semibold mb-1">
                {ticket.folio}
              </span>
              <p className="text-gray-700 font-medium">
                {ticket.origen} → {ticket.destino}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-gray-900 mr-2">
                ${Number(ticket.precio).toLocaleString("es-MX", { minimumFractionDigits: 2 })}
              </span>

              {/* Botón Ver/Imprimir */}
              <Link
                href={`/tickets/${ticket.id}`}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold px-3 py-2 rounded-lg transition border border-blue-200"
              >
                👁️ Ver / Imprimir
              </Link>

              {onEliminarTicket && (
                <button
                  onClick={() => onEliminarTicket(ticket.id)}
                  className="text-red-500 hover:text-red-700 text-xs bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg transition font-medium"
                >
                  Eliminar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}