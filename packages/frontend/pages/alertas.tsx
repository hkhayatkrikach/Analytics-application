import { useMemo } from 'react';
import AlertsList from '../components/AlertsList';
import ControlBar from '../components/ControlBar';
import DashboardKPIs from '../components/DashboardKPIs';
import Layout from '../components/Layout';
import SectionIntro from '../components/SectionIntro';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';

export default function AlertasPage() {
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';

  const incidentes = useMemo(() => {
    if (!data) return [];
    return data.metrics
      .filter((m) => m.sessions === 0 || m.bookings === 0)
      .slice(0, 6)
      .map((m) => ({
        date: m.date,
        reason: m.sessions === 0 ? 'Sesiones en cero' : 'Bookings en cero',
        value: m.sessions === 0 ? 'Tracking' : 'Conversión',
      }));
  }, [data]);

  return (
    <Layout title="Alertas · Paraty Analytics" description="Panel de alertas con reglas y anomalías mock.">
      <SectionIntro
        eyebrow={`Alertas · ${hotelName}`}
        title="Salud operativa en tiempo real"
        subtitle="Reglas de negocio y tracking con visual premium; detecta caídas de reservas, sesiones en cero o tráfico not set."
        rightSlot={<div className="rb-badge rb-badge--warning">Alertas vivas</div>}
      />

      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />

      <section className="rb-section">
        <div className="rb-grid">
          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <p className="rb-overline">Alertas inteligentes</p>
              <span className="rb-dates">{rangeLabel}</span>
            </div>
            {error ? <div className="rb-alerts rb-alerts--empty">{error}</div> : <AlertsList alerts={data?.alerts} loading={loading} />}
          </div>
          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <p className="rb-overline">Incidentes detectados</p>
              <span className="rb-dates">Tracking + conversión</span>
            </div>
            <ul className="rb-list">
              <li>
                <strong>Días con 0 sesiones</strong>
                <span>{data?.metrics.filter((m) => m.sessions === 0).length ?? 0}</span>
              </li>
              <li>
                <strong>Bookings en caída</strong>
                <span>
                  {data?.deltas?.bookings
                    ? `${(data.deltas.bookings * 100).toFixed(1)}% vs periodo anterior`
                    : 'Periodo inicial'}
                </span>
              </li>
              <li>
                <strong>Not set share</strong>
                <span>{data?.averageNotSetShare ? `${(data.averageNotSetShare * 100).toFixed(1)}%` : '—'}</span>
              </li>
            </ul>
            <div className="rb-timeline">
              {incidentes.length ? (
                incidentes.map((i) => (
                  <div className="rb-timeline__item" key={i.date}>
                    <div>
                      <p>{i.reason}</p>
                      <small>{i.date}</small>
                    </div>
                    <span>{i.value}</span>
                  </div>
                ))
              ) : (
                <div className="rb-alerts rb-alerts--empty">Sin incidentes críticos en este rango.</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
