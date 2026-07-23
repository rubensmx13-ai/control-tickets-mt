interface Props {
  folio: string;
  origen: string;
  destino: string;
  precio: string;

  setFolio: (valor: string) => void;
  setOrigen: (valor: string) => void;
  setDestino: (valor: string) => void;
  setPrecio: (valor: string) => void;

  guardarTicket: () => void;
}

export default function FormularioTicket({
  folio,
  origen,
  destino,
  precio,
  setFolio,
  setOrigen,
  setDestino,
  setPrecio,
  guardarTicket,
}: Props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">

      <h2 className="text-xl font-bold mb-4">
        Nuevo Ticket
      </h2>

      <input
        className="border p-2 rounded w-full mb-3"
        placeholder="Folio"
        value={folio}
        onChange={(e) => setFolio(e.target.value)}
      />

      <input
        className="border p-2 rounded w-full mb-3"
        placeholder="Origen"
        value={origen}
        onChange={(e) => setOrigen(e.target.value)}
      />

      <input
        className="border p-2 rounded w-full mb-3"
        placeholder="Destino"
        value={destino}
        onChange={(e) => setDestino(e.target.value)}
      />

      <input
        className="border p-2 rounded w-full mb-3"
        placeholder="Precio"
        type="number"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button
        onClick={guardarTicket}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Guardar Ticket
      </button>

    </div>
  );
}