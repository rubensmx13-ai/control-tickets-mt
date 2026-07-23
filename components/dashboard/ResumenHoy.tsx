type Props = {
  tickets: number;
  total: number;
};

export default function ResumenHoy({ tickets, total }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-6">

      <h2 className="text-2xl font-semibold mb-4">
        Resumen de Hoy
      </h2>

      <p className="text-lg">
        Tickets: <strong>{tickets}</strong>
      </p>

      <p className="text-lg">
        Total: <strong>${total}</strong>
      </p>

    </div>
  );
}