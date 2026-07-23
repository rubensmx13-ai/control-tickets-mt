import * as XLSX from "xlsx";
import { Ticket } from "@/types/ticket";

export function exportarTicketsAExcel(tickets: Ticket[], nombreArchivo: string = "Reporte_Tickets") {
  if (tickets.length === 0) {
    alert("No hay datos para exportar.");
    return;
  }

  // 1. Mapeamos los datos para que los encabezados de las columnas en Excel sean limpios y claros
  const datosExcel = tickets.map((t) => ({
    Folio: t.folio,
    Origen: t.origen,
    Destino: t.destino,
    "Precio (MXN)": Number(t.precio),
    Fecha: t.fecha || t.created_at?.split("T")[0] || "N/A",
    Operador: t.operador || "Operador General",
    Observaciones: t.observaciones || "",
  }));

  // 2. Crear una hoja de trabajo (Worksheet) y un libro (Workbook)
  const hoja = XLSX.utils.json_to_sheet(datosExcel);
  const libro = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(libro, hoja, "Tickets");

  // 3. Descargar el archivo .xlsx
  XLSX.writeFile(libro, `${nombreArchivo}_${new Date().toISOString().split("T")[0]}.xlsx`);
}