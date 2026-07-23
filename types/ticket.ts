// Estructura principal de un Ticket en nuestro sistema
export interface Ticket {
  id: string;            // Identificador único (UUID)
  folio: string;         // Folio del ticket (ej: "MTY-001")
  origen: string;        // Punto de partida (ej: "Terminal A - MTY")
  destino: string;       // Destino final (ej: "Hotel Lucerna San Pedro")
  precio: number;        // Costo del viaje en Pesos Mexicanos (MXN)
  fecha: string;         // Fecha del servicio (ISO string: "2026-07-22")
  operador: string;      // Nombre del conductor/operador asignado
  observaciones?: string; // Notas adicionales (opcional)
  created_at: string;    // Fecha/hora de registro en el sistema
}

// Estructura para el resumen de métricas del Dashboard
export interface DashboardStats {
  ticketsHoy: number;
  totalGanadoHoy: number;
  promedioPorTicket: number;
}