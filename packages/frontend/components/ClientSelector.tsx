import { useClientContext } from '../context/ClientContext';

interface ClientSelectorProps {
  label?: string;
  compact?: boolean;
}

export default function ClientSelector({ label = 'Hotel', compact }: ClientSelectorProps) {
  const { clients, selectedClientId, setSelectedClientId, loading, error, reload } = useClientContext();

  if (loading) {
    return <div className="rb-select">{label}: cargando...</div>;
  }

  if (error) {
    return (
      <div className="rb-select">
        <div className="rb-alerts rb-alerts--empty">
          {error}
          <button className="rb-btn rb-btn--ghost" onClick={reload}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!clients.length) {
    return <div className="rb-select">{label}: sin clientes disponibles</div>;
  }

  return (
    <div className="rb-select">
      <label htmlFor="client-select">{label}</label>
      <select
        id="client-select"
        value={selectedClientId ?? ''}
        onChange={(e) => setSelectedClientId(e.target.value)}
        aria-label="Seleccionar hotel"
      >
        {clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.hotelName} · {client.category}
          </option>
        ))}
      </select>
    </div>
  );
}
