import { motion } from 'framer-motion';
import { Alert } from '../types';

interface AlertsListProps {
  alerts?: Alert[];
  loading: boolean;
}

export default function AlertsList({ alerts = [], loading }: AlertsListProps) {
  if (loading) {
    return (
      <div className="rb-alerts">
        <div className="skeleton skeleton--alert" />
        <div className="skeleton skeleton--alert" />
      </div>
    );
  }

  if (!alerts.length) {
    return <div className="rb-alerts rb-alerts--empty">No hay alertas activas para este periodo.</div>;
  }

  return (
    <div className="rb-alerts">
      {alerts.map((alert, idx) => (
        <motion.div
          key={`${alert.message}-${idx}`}
          className={`rb-alert rb-alert--${alert.type}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04 * idx }}
        >
          <div className="rb-alert__icon">{alert.type === 'error' ? '⛔' : '⚠️'}</div>
          <div className="rb-alert__body">
            <p>{alert.message}</p>
            <span>{alert.type === 'error' ? 'Crítico' : 'Atención'}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
