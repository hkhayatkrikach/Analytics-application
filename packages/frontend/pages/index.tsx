import { useRouter } from 'next/router';
import AlertsList from '../components/AlertsList';
import ControlBar from '../components/ControlBar';
import DashboardCharts from '../components/DashboardCharts';
import DashboardKPIs from '../components/DashboardKPIs';
import Hero from '../components/Hero';
import Layout from '../components/Layout';
import NavigationTiles from '../components/NavigationTiles';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';

export default function Home() {
  const router = useRouter();
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';

  return (
    <Layout
      title="Overview · Paraty Analytics"
      description="Panel premium multi-hotel con datos mock, alertas y experiencia estilo agencia."
      hero={<Hero hotelName={hotelName} seed={data?.seed ?? seed} />}
    >
      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />

      <section className="rb-section">
        <div className="rb-section-header">
          <div>
            <p className="rb-overline">Dashboard · {hotelName}</p>
            <h2>Salud de medición y rendimiento</h2>
          </div>
          <div className="rb-dates">{data ? `${data.dateRange.start} - ${data.dateRange.end}` : 'Cargando...'}</div>
        </div>
        {error ? (
          <div className="rb-alerts rb-alerts--empty">{error}</div>
        ) : (
          <>
            <AlertsList alerts={data?.alerts} loading={loading} />
            <DashboardCharts data={data} loading={loading} />
          </>
        )}
      </section>

      <section className="rb-section">
        <div className="rb-section-header">
          <div>
            <p className="rb-overline">Explora más</p>
            <h2>Salta rápido a módulos avanzados</h2>
          </div>
          <span className="rb-dates">Menú premium · {hotelName}</span>
        </div>
        <NavigationTiles currentPath={router.pathname} />
      </section>
    </Layout>
  );
}
