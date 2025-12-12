import { useMemo } from 'react';
import AlertsList from '../components/AlertsList';
import ControlBar from '../components/ControlBar';
import DashboardKPIs from '../components/DashboardKPIs';
import Layout from '../components/Layout';
import SectionIntro from '../components/SectionIntro';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';

export default function ClarityPage() {
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';

  const uxSignals = useMemo(() => {
    if (!data) {
      return {
        rage: 0,
        scroll: 0,
        heatmap: 0,
        focusLoss: 0,
      };
    }
    const zeroSessions = data.metrics.filter((m) => m.sessions === 0).length;
    const rage = Math.min(35, Math.round((data.averageNotSetShare ?? 0.15) * 80) + zeroSessions * 2);
    const scroll = 72 + Math.min(18, Math.round(data.totals.bookings / Math.max(data.metrics.length, 1)));
    const heatmap = 68 + Math.min(20, Math.round(data.totals.sessions / 1200));
    const focusLoss = Math.min(28, Math.round((data.averageNotSetShare ?? 0.12) * 70));
    return { rage, scroll, heatmap, focusLoss };
  }, [data]);

  return (
    <Layout
      title="Clarity · Paraty Analytics"
      description="Insights de UX simulados: rage clicks, scroll depth y estabilidad visual."
    >
      <SectionIntro
        eyebrow={`Clarity · ${hotelName}`}
        title="UX sin fricción"
        subtitle="Detecta señales tempranas de fricción en el sitio: rage clicks, scroll y cobertura de heatmaps."
        rightSlot={<div className="rb-badge">Viewport limpio · {rangeLabel}</div>}
      />

      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} withDeltas={false} />

      <section className="rb-section">
        <div className="rb-grid rb-grid--three">
          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <p className="rb-overline">Heatmaps</p>
              <span className="rb-dates">{rangeLabel}</span>
            </div>
            <div className="rb-progress">
              <span>Cobertura</span>
              <div className="rb-progress__bar">
                <div style={{ width: `${uxSignals.heatmap}%` }} />
              </div>
              <small>{uxSignals.heatmap}% de pantallas con mapa de calor</small>
            </div>
            <div className="rb-progress">
              <span>Scroll medio</span>
              <div className="rb-progress__bar">
                <div style={{ width: `${uxSignals.scroll}%` }} />
              </div>
              <small>Profundidad de lectura</small>
            </div>
          </div>

          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <p className="rb-overline">Señales de frustración</p>
              <span className="rb-dates">Tracking técnico</span>
            </div>
            <div className="rb-progress">
              <span>Rage clicks</span>
              <div className="rb-progress__bar rb-progress__bar--warning">
                <div style={{ width: `${uxSignals.rage}%` }} />
              </div>
              <small>{uxSignals.rage}% de sesiones con clics repetidos</small>
            </div>
            <div className="rb-progress">
              <span>Pérdida de foco</span>
              <div className="rb-progress__bar">
                <div style={{ width: `${uxSignals.focusLoss}%` }} />
              </div>
              <small>{uxSignals.focusLoss}% cambia de pestaña o abandona</small>
            </div>
          </div>

          <div className="rb-card rb-card--panel">
            <div className="rb-card__header">
              <p className="rb-overline">Alertas UX</p>
              <span className="rb-dates">Estado vivo</span>
            </div>
            {error ? <div className="rb-alerts rb-alerts--empty">{error}</div> : <AlertsList alerts={data?.alerts} loading={loading} />}
          </div>
        </div>
      </section>
    </Layout>
  );
}
