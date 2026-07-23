"use client";

import { useState } from "react";
import { useTickets } from "@/hooks/useTickets";

export default function CierreCajaPage() {
  const { tickets, isLoaded } = useTickets();
  const [montoContado, setMontoContado] = useState<string>("");
  const [observaciones, setObservaciones] = useState<string>("");

  // Obtenemos los boletos creados el día de hoy
  const hoy = new Date().toDateString();
  const ticketsHoy = tickets.filter((t) => {
    const fecha = new Date(t.fecha || t.created_at);
    return fecha.toDateString() === hoy;
  });

  // Totales de la jornada de hoy
  const totalEsperado = ticketsHoy.reduce((acc, t) => acc + Number(t.precio), 0);
  const totalBoletosHoy = ticketsHoy.length;

  // Cálculo automático de descuadre
  const contadoNum = parseFloat(montoContado) || 0;
  const diferencia = contadoNum - totalEsperado;

  if (!isLoaded) {
    return (
      <div className="p-10 text-center text-gray-500 font-medium">
        Cargando datos del cierre de caja...
      </div>
    );
  }

  return (
    <main className="p-6 md:p-10 flex justify-center items-start min-h-screen">
      <div className="w-full max-w-2xl space-y-6">
        
        {/* Cabecera y botón de imprimir */}
        <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span>🔒</span> Cierre de Caja Diario
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Arqueo de efectivo vs. boletos vendidos hoy.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition flex items-center justify-center gap-2"
          >
            <span>🖨️</span>
            <span>Imprimir Arqueo</span>
          </button>
        </div>

        {/* Formulario e informe impreso */}
        <div className="bg-white p-8 rounded-xl shadow border border-gray-200 print:shadow-none print:border-none print:p-0 space-y-6">
          
          <div className="text-center border-b pb-4">
            <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
              Reporte de Arqueo de Caja
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Transportes Aeropuerto Monterrey • Fecha: {new Date().toLocaleDateString("es-MX")}
            </p>
          </div>

          {/* Resumen numérico */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <span className="text-xs text-gray-500 font-semibold uppercase block">
                Boletos Vendidos Hoy
              </span>
              <span className="text-2xl font-bold text-gray-800 mt-1 block">
                {totalBoletosHoy} viajes
              </span>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <span className="text-xs text-blue-600 font-semibold uppercase block">
                Total Esperado en Sistema
              </span>
              <span className="text-2xl font-extrabold text-blue-900 mt-1 block">
                ${totalEsperado.toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN
              </span>
            </div>
          </div>

          {/* Ingreso de dinero contado */}
          <div className="space-y-4 pt-2 border-t">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700 block mb-1">
                Dinero Físico en Caja ($):
              </span>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={montoContado}
                onChange={(e) => setMontoContado(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg text-lg font-bold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none print:bg-transparent print:border-none print:p-0"
              />
            </label>

            {/* Banner de resultado */}
            {montoContado !== "" && (
              <div
                className={`p-4 rounded-lg border ${
                  diferencia === 0
                    ? "bg-green-50 border-green-200 text-green-800"
                    : diferencia > 0
                    ? "bg-blue-50 border-blue-200 text-blue-800"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                <div className="flex justify-between items-center font-bold">
                  <span>Resultado del Arqueo:</span>
                  <span>
                    {diferencia === 0
                      ? "✅ CAJA CUADRADA"
                      : diferencia > 0
                      ? `🟢 SOBRANTE: $${diferencia.toFixed(2)}`
                      : `🔴 FALTANTE: $${Math.abs(diferencia).toFixed(2)}`}
                  </span>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Notas / Observaciones del Cierre:
              </label>
              <textarea
                rows={3}
                placeholder="Anota cualquier incidencia o detalle del turno..."
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none print:border-none print:p-0"
              />
            </div>
          </div>

          {/* Lista rápida de boletos de hoy */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">
              Desglose de Boletos de Hoy ({ticketsHoy.length})
            </h3>
            {ticketsHoy.length > 0 ? (
              <div className="space-y-2 max-h-48 overflow-y-auto print:max-h-none">
                {ticketsHoy.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between text-xs p-2 bg-gray-50 rounded border border-gray-100"
                  >
                    <span className="font-semibold text-blue-600">{t.folio}</span>
                    <span>{t.origen} → {t.destino}</span>
                    <span className="font-bold">${Number(t.precio).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400">Aún no hay boletos registrados el día de hoy.</p>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}