import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import {
  Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Nav } from '../../components/Nav';
import { api } from '../../lib/api';
import { Alert, ClarityMetric, Ga4Metric, GscMetric } from '../../types';

export default function ClientDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [ga4, setGa4] = useState<Ga4Metric[]>([]);
  const [gsc, setGsc] = useState<GscMetric[]>([]);
  const [clarity, setClarity] = useState<ClarityMetric[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }
    api.fetchMetrics(token, id as string).then(() => reloadData(token));
  }, [id, router]);

  const reloadData = async (token: string) => {
    const [ga4Metrics, gscMetrics, clarityMetrics, alertList] = await Promise.all([
      api.listGa4(token, id as string),
      api.listGsc(token, id as string),
      api.listClarity(token, id as string),
      api.listAlerts(token, id as string),
    ]);
    setGa4(ga4Metrics);
    setGsc(gscMetrics);
    setClarity(clarityMetrics);
    setAlerts(alertList);
  };

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <main>
      <Nav onLogout={logout} />
      <h2>Dashboard de cliente</h2>

      <div className="card">
        <h3>GA4 - Sesiones</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={ga4}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="capturedAt" hide />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sessions" stroke="#0b5ed7" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Search Console - Impresiones</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={gsc}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="capturedAt" hide />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="impressions" stroke="#28a745" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Clarity</h3>
        <p>Sesiones: {clarity.reduce((acc, m) => acc + m.sessions, 0)}</p>
        <ul>
          {clarity.map((m) => (
            <li key={m.capturedAt}>{m.heatmapSummary}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Alertas</h3>
        {alerts.length === 0 && <p>No hay alertas activas.</p>}
        <ul>
          {alerts.map((alert) => (
            <li key={alert.id}>
              <strong>{alert.type}</strong> - {alert.message} ({new Date(alert.detectedAt).toLocaleString()})
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
