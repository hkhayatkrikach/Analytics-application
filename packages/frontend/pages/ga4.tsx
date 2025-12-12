import { useMemo } from 'react';
import AlertsList from '../components/AlertsList';
import ControlBar from '../components/ControlBar';
import DashboardCharts from '../components/DashboardCharts';
import DashboardKPIs from '../components/DashboardKPIs';
import Layout from '../components/Layout';
import SectionIntro from '../components/SectionIntro';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';

export default function GA4Page() {
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';

  const insights = useMemo(() => {
    if (!data) return [];
    const conversionRate = data.totals.sessions ? data.totals.bookings / data.totals.sessions : 0;
    const revenuePerSession = data.totals.sessions ? data.totals.revenue / data.totals.sessions : 0;
    const bestDay = data.metrics.reduce((acc, m) => (m.revenue > acc.revenue ? m : acc), data.metrics[0]);
    const zeroDays = data.metrics.filter((m) => m.sessions === 0).length;
    return [
      { title: 'Tasa de conversión', value: `${(conversionRate * 100).toFixed(2)}%`, helper: 'Bookings / sesiones' },
      {
        title: 'Revenue por sesión',
        value: revenuePerSession
          ? revenuePerSession.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
          : '—',
        helper: 'Valor medio por visita',
      },
      {
        title: 'Día pico',
        value: bestDay ? bestDay.date : '—',
        helper: bestDay ? `${bestDay.revenue.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}` : '',
      },
      {
        title: 'Días sin tracking',
        value: zeroDays.toString(),
        helper: 'Sesiones registradas en cero',
      },
    ];
  }, [data]);

  return (
    <Layout title="GA4 · Paraty Analytics" description="Visual GA4 premium para sesiones, bookings y revenue.">
      <SectionIntro
        eyebrow={`GA4 · ${hotelName}`}
        title="Performance digital con mirada Ray-Ban"
        subtitle="Detalle de sesiones, reservas y engagement con animaciones suaves y estilo de agencia."
        rightSlot={<div className="rb-badge">Rango · {rangeLabel}</div>}
      />

      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />

      <section className="rb-section">
        <div className="rb-grid">
        <div className="rb-card rb-card--panel">
          <div className="rb-card__header">
            <div>
              <p className="rb-overline">Engagement</p>
              <h3>Insights clave</h3>
            </div>
            <span className="rb-dates">{data ? `${data.dateRange.start} · ${data.dateRange.end}` : 'Cargando'}</span>
          </div>
          <div className="rb-spotlights">
            {insights.map((insight) => (
              <div className="rb-spotlight" key={insight.title}>
                  <p>{insight.title}</p>
                  <strong>{insight.value}</strong>
                  <small>{insight.helper}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <div>
                <p className="rb-overline">Alertas inteligentes</p>
                <h3>Reglas activas</h3>
              </div>
              <span className="rb-dates">Estado técnico</span>
            </div>
            <AlertsList alerts={data?.alerts} loading={loading} />
          </div>
        </div>
      </section>

      <section className="rb-section">
        {error ? <div className="rb-alerts rb-alerts--empty">{error}</div> : <DashboardCharts data={data} loading={loading} />}
      </section>
    </Layout>
  );
}
