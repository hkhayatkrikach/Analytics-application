import { useMemo } from 'react';
import ControlBar from '../components/ControlBar';
import DashboardCharts from '../components/DashboardCharts';
import DashboardKPIs from '../components/DashboardKPIs';
import Layout from '../components/Layout';
import SectionIntro from '../components/SectionIntro';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';

export default function SearchConsolePage() {
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';

  const queryRows = useMemo(() => {
    if (!data) return [];
    return data.metrics.slice(0, 7).map((row, idx) => {
      const base = parseInt(row.date.replace(/-/g, ''), 10);
      const clicks = Math.max(12, Math.round(row.bookings * 6 + (base % 40)));
      const impressions = Math.max(clicks + 100, Math.round(clicks * (3 + ((base % 9) / 10))));
      const ctr = impressions ? clicks / impressions : 0;
      const position = (idx + 1) * 1.4 + (base % 3);
      return { query: `Oasis brand ${idx + 1}`, clicks, impressions, ctr, position };
    });
  }, [data]);

  const avgCtr = useMemo(() => {
    if (!queryRows.length) return 0;
    return queryRows.reduce((sum, q) => sum + q.ctr, 0) / queryRows.length;
  }, [queryRows]);

  return (
    <Layout
      title="Search Console · Paraty Analytics"
      description="SEO insights simulados con estética premium y datos conectados a tu hotel seleccionado."
    >
      <SectionIntro
        eyebrow={`Search Console · ${hotelName}`}
        title="Visibilidad orgánica impecable"
        subtitle="Estado de consultas de marca y genéricas con tablas limpias y micro-interacciones."
        rightSlot={<div className="rb-badge">CTR prom · {(avgCtr * 100).toFixed(1)}%</div>}
      />

      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />

      <section className="rb-section">
        <div className="rb-grid rb-grid--two">
          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <div>
                <p className="rb-overline">Consultas</p>
                <h3>Top palabras clave</h3>
              </div>
              <span className="rb-dates">Mock · {rangeLabel}</span>
            </div>
            <div className="rb-table rb-table--compact">
              <div className="rb-table__head rb-table__head--five">
                <span>Query</span>
                <span>Clicks</span>
                <span>Impresiones</span>
                <span>CTR</span>
                <span>Posición</span>
              </div>
              <div className="rb-table__body">
                {queryRows.map((row) => (
                  <div className="rb-table__row rb-table__row--five" key={row.query}>
                    <span>{row.query}</span>
                    <span>{row.clicks.toLocaleString('es-ES')}</span>
                    <span>{row.impressions.toLocaleString('es-ES')}</span>
                    <span>{(row.ctr * 100).toFixed(1)}%</span>
                    <span>#{row.position.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <div>
                <p className="rb-overline">Performance orgánica</p>
                <h3>Lectura ejecutiva</h3>
              </div>
              <span className="rb-dates">{rangeLabel}</span>
            </div>
            <ul className="rb-list">
              <li>
                <strong>CTR medio</strong>
                <span>{(avgCtr * 100).toFixed(1)}%</span>
              </li>
              <li>
                <strong>Clicks sobre bookings</strong>
                <span>
                  {data
                    ? `${Math.round(queryRows.reduce((sum, q) => sum + q.clicks, 0) / Math.max(data.totals.bookings, 1))} clicks por booking`
                    : '—'}
                </span>
              </li>
              <li>
                <strong>Variación sesiones</strong>
                <span>
                  {data?.deltas?.sessions
                    ? `${(data.deltas.sessions * 100).toFixed(1)}% vs periodo anterior`
                    : 'Periodo inicial'}
                </span>
              </li>
              <li>
                <strong>Share not set</strong>
                <span>{data?.averageNotSetShare ? `${(data.averageNotSetShare * 100).toFixed(1)}%` : '—'}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rb-section">
        {error ? <div className="rb-alerts rb-alerts--empty">{error}</div> : <DashboardCharts data={data} loading={loading} />}
      </section>
    </Layout>
  );
}
