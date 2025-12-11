import { motion } from 'framer-motion';
import { MetricsResponse } from '../types';

interface DashboardKPIsProps {
  data?: MetricsResponse;
  loading: boolean;
  rangeLabel: string;
}

const shimmer = (
  <div className="skeleton skeleton--kpi">
    <div />
    <div />
  </div>
);

export default function DashboardKPIs({ data, loading, rangeLabel }: DashboardKPIsProps) {
  const items = [
    { label: 'Sesiones', value: data?.totals.sessions.toLocaleString('es-ES') ?? '—' },
    { label: 'Bookings', value: data?.totals.bookings.toLocaleString('es-ES') ?? '—' },
    {
      label: 'Revenue',
      value: data ? `${data.totals.revenue.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}` : '—',
    },
  ];

  return (
    <div className="rb-kpis">
      {items.map((item, idx) => (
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
        </motion.div>
      ))}
    </div>
  );
}
