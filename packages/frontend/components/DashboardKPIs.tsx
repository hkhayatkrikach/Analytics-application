import { motion } from 'framer-motion';
import { MetricsResponse } from '../types';

export type DashboardKPIItem = {
  label: string;
  value: number | string;
  delta?: number;
};

interface DashboardKPIsProps {
  data?: MetricsResponse;
  items?: DashboardKPIItem[];
  loading?: boolean;
  rangeLabel?: string;
  withDeltas?: boolean;
}

const shimmer = (
  <div className="skeleton skeleton--kpi">
    <div />
    <div />
  </div>
);

export default function DashboardKPIs({
  data,
  items,
  loading = false,
  rangeLabel = '',
  withDeltas = true,
}: DashboardKPIsProps) {
  const computedItems: DashboardKPIItem[] =
    items ??
    [
      {
        label: 'Sesiones',
        value: data?.totals.sessions.toLocaleString('es-ES') ?? '—',
        delta: data?.deltas?.sessions,
      },
      {
        label: 'Bookings',
        value: data?.totals.bookings.toLocaleString('es-ES') ?? '—',
        delta: data?.deltas?.bookings,
      },
      {
        label: 'Revenue',
        value: data
          ? `${data.totals.revenue.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}`
          : '—',
        delta: data?.deltas?.revenue,
      },
    ];

  return (
    <div className="rb-kpis">
      {computedItems.map((item, idx) => (
        <motion.div
          key={item.label}
          className="rb-kpi"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * idx }}
        >
          <p>{item.label}</p>
          {loading ? shimmer : <strong>{item.value}</strong>}
          <span>{rangeLabel}</span>
          {!loading && withDeltas !== false && typeof item.delta === 'number' ? (
            <span className={`rb-kpi__delta ${item.delta >= 0 ? 'is-up' : 'is-down'}`}>
              {item.delta >= 0 ? '▲' : '▼'} {(item.delta * 100).toFixed(1)}% vs periodo anterior
            </span>
          ) : null}
        </motion.div>
      ))}
    </div>
  );
}
