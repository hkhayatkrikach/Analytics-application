import { motion } from 'framer-motion';
import { useClientContext } from '../context/ClientContext';
import { RANGE_OPTIONS } from '../lib/dashboardConfig';
import { RangeOption } from '../types';

interface ControlBarProps {
  range: RangeOption;
  onRangeChange: (range: RangeOption) => void;
  seed?: string;
  onRefreshSeed: () => void;
}

export default function ControlBar({ range, onRangeChange, seed, onRefreshSeed }: ControlBarProps) {
  const { clients, selectedClientId, setSelectedClientId, loading, error, reload } = useClientContext();

  return (
    <section className="rb-controls">
      <div className="rb-control-bar">
        <div className="rb-select">
          <label htmlFor="hotel">Hotel</label>
          {loading ? (
            <div className="skeleton skeleton--kpi" />
          ) : error ? (
            <div className="rb-alerts rb-alerts--empty">
              {error}
              <button className="rb-btn rb-btn--ghost" onClick={reload}>
                Reintentar
              </button>
            </div>
          ) : (
            <select
              id="hotel"
              value={selectedClientId ?? ''}
              onChange={(e) => setSelectedClientId(e.target.value)}
              aria-label="Seleccionar hotel"
            >
              {clients.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.hotelName} · {hotel.category}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="rb-select">
          <label htmlFor="range">Rango</label>
          <select id="range" value={range} onChange={(e) => onRangeChange(e.target.value as RangeOption)}>
            {RANGE_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div className="rb-refresh">
          <div>
            <p>Demo dinámica</p>
            <small>Seed: {seed ?? 'default'}</small>
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={onRefreshSeed}>
            Refrescar datos demo
          </motion.button>
        </div>
      </div>
    </section>
  );
}
