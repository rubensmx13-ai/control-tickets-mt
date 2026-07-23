"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormularioTicket from "@/components/tickets/FormularioTicket";
import ListaTickets from "@/components/tickets/ListaTickets";
import { useTickets } from "@/hooks/useTickets";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { tickets, isLoaded, agregarTicket, eliminarTicket, totalGanado } = useTickets();
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const [folio, setFolio] = useState("");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [precio, setPrecio] = useState("");

  // 🔒 PROTECCIÓN DE RUTA: Si no está cargando y no hay usuario, manda a /login
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleGuardarTicket = () => {
    if (!folio || !origen || !destino || !precio) {
      alert("Por favor completa todos los campos requeridos.");
      return;
    }

    agregarTicket({
      folio,
      origen,
      destino,
      precio: Number(precio),
      fecha: new Date().toISOString().split("T")[0],
      operador: user?.email || "Operador General",
    });

    // Limpiar campos del formulario
    setFolio("");
    setOrigen("");
    setDestino("");
    setPrecio("");
  };

  // Muestra una pantalla de carga mientras revisa si hay sesión activa
  if (loading || !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-2">
          <div className="animate-spin text-3xl">🚐</div>
          <p className="text-sm text-gray-500 font-medium">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario, no renderizamos el contenido mientras se ejecuta la redirección
  if (!user) {
    return null;
  }

  return (
    <main className="p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Encabezado Dashboard */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                🚐 Control de Tickets Aeropuerto
              </h1>
              <p className="text-sm text-gray-500">Resumen y captura rápida de viajes</p>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Información del Usuario / Operador Logueado */}
              <div className="text-right border-r pr-6 hidden md:block">
                <span className="text-xs text-gray-400 block font-semibold">Operador Activo</span>
                <span className="text-xs font-bold text-gray-700">{user.email}</span>
              </div>

              {/* Total Ganado */}
              <div className="text-left sm:text-right">
                <span className="text-xs text-gray-500 block uppercase font-semibold">Total Recaudado</span>
                <span className="text-2xl font-bold text-green-600">
                  ${totalGanado.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Menú de Navegación y Botón de Cerrar Sesión */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/"
                className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm"
              >
                🏠 Captura / Inicio
              </Link>
              <Link
                href="/tickets/historial"
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
              >
                📋 Historial
              </Link>
              <Link
                href="/reportes"
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
              >
                📈 Reportes
              </Link>
              <Link
                href="/cierre-caja"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
              >
                🔒 Cierre de Caja
              </Link>
            </div>

            {/* Botón de Salir */}
            <button
              onClick={logout}
              className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* Formulario de Captura */}
        <FormularioTicket
          folio={folio}
          origen={origen}
          destino={destino}
          precio={precio}
          setFolio={setFolio}
          setOrigen={setOrigen}
          setDestino={setDestino}
          setPrecio={setPrecio}
          guardarTicket={handleGuardarTicket}
        />

        {/* Componente de Lista / Tabla de Tickets */}
        <ListaTickets tickets={tickets} onEliminarTicket={eliminarTicket} />

      </div>
    </main>
  );
}