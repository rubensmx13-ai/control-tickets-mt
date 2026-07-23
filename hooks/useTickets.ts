"use client";

import { useState, useEffect } from "react";
import { Ticket } from "@/types/ticket";
import { supabase } from "@/lib/supabase";

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Cargar tickets desde Supabase
  const obtenerTickets = async () => {
    try {
      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error al obtener tickets:", error.message);
        return;
      }

      if (data) {
        setTickets(data as Ticket[]);
      }
    } catch (err) {
      console.error("Error inesperado al conectar con Supabase:", err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    obtenerTickets();
  }, []);

  // 2. Insertar un nuevo ticket en Supabase
  const agregarTicket = async (nuevoTicketData: Omit<Ticket, "id" | "created_at">) => {
    try {
      const { data, error } = await supabase
        .from("tickets")
        .insert([nuevoTicketData])
        .select();

      if (error) {
        console.error("Error al guardar ticket:", error.message);
        alert("Ocurrió un error al guardar el ticket en la base de datos.");
        return;
      }

      if (data && data.length > 0) {
        // Agregamos el ticket insertado (con su ID real generado por PostgreSQL) al estado local
        setTickets((prev) => [data[0] as Ticket, ...prev]);
      }
    } catch (err) {
      console.error("Error al insertar ticket:", err);
    }
  };

  // 3. Eliminar ticket en Supabase
  const eliminarTicket = async (id: string) => {
    try {
      const { error } = await supabase
        .from("tickets")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Error al eliminar ticket:", error.message);
        alert("Ocurrió un error al intentar eliminar el ticket.");
        return;
      }

      // Actualizamos el estado de la UI
      setTickets((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error al borrar ticket:", err);
    }
  };

  // 4. Cálculo del total recaudado
  const totalGanado = tickets.reduce((acc, t) => acc + Number(t.precio), 0);

  return {
    tickets,
    isLoaded,
    agregarTicket,
    eliminarTicket,
    totalGanado,
    recargarTickets: obtenerTickets,
  };
}