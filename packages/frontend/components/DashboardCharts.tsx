import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MetricsResponse } from '../types';

interface DashboardChartsProps {
  data?: MetricsResponse;
  loading: boolean;
}

const chartSkeleton = (
  <div className="skeleton skeleton--chart">
    <div />
  </div>
);

export default function DashboardCharts({ data, loading }: DashboardChartsProps) {
  const chartData = data?.metrics ?? [];

  return (
    <div className="rb-charts">
      <motion.div className="rb-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rb-card__header">
          <p>Sesiones diarias</p>
          <span>{data ? `${data.dateRange.start} · ${data.dateRange.end}` : '—'}</span>
        </div>
        {loading ? (
          chartSkeleton
        ) : (
          <div className="rb-card__chart">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 12 }}>
                <defs>
                  <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4d00" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#161616" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#8c8c8c', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                  angle={-30}
                  height={50}
                  dy={8}
                />
                <YAxis tick={{ fill: '#8c8c8c' }} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <Tooltip contentStyle={{ background: '#111', border: '1px solid #2a2a2a' }} labelStyle={{ color: '#fff' }} />
                <Area type="monotone" dataKey="sessions" stroke="#ff4d00" fillOpacity={1} fill="url(#colorSessions)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </motion.div>

      <motion.div className="rb-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rb-card__header">
          <p>Bookings & Revenue</p>
          <span>Comparativa diaria</span>
        </div>
        {loading ? (
          chartSkeleton
        ) : (
          <div className="rb-card__chart">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 12 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#8c8c8c', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                  angle={-30}
                  height={50}
                  dy={8}
                />
                <YAxis tick={{ fill: '#8c8c8c' }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#111', border: '1px solid #2a2a2a' }} labelStyle={{ color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="bookings" stroke="#ffe066" dot={false} strokeWidth={2} name="Bookings" />
                <Line type="monotone" dataKey="revenue" stroke="#66d9ff" dot={false} strokeWidth={2} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </motion.div>

      <motion.div className="rb-card rb-card--table" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rb-card__header">
          <p>Detalle diario</p>
          <span>Datos brutos mock</span>
        </div>
        {loading ? (
          <div className="skeleton skeleton--table" />
        ) : (
          <div className="rb-table">
            <div className="rb-table__head">
              <span>Fecha</span>
              <span>Sesiones</span>
              <span>Bookings</span>
              <span>Revenue</span>
            </div>
            <div className="rb-table__body">
              {chartData.map((row) => (
                <div className="rb-table__row" key={row.date}>
                  <span>{row.date}</span>
                  <span>{row.sessions.toLocaleString('es-ES')}</span>
                  <span>{row.bookings.toLocaleString('es-ES')}</span>
                  <span>
                    {row.revenue.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
