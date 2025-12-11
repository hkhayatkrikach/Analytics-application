import Head from 'next/head';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import AlertsList from '../components/AlertsList';
import DashboardCharts from '../components/DashboardCharts';
import DashboardKPIs from '../components/DashboardKPIs';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import { fetchMetrics } from '../lib/api';
import { MetricsResponse, RangeOption } from '../types';

const hotels = [
  { id: 'oasis_cancun', label: 'Oasis Cancún' },
  { id: 'oasis_tenerife', label: 'Oasis Tenerife' },
  { id: 'oasis_malaga', label: 'Oasis Málaga' },
];

const ranges: { value: RangeOption; label: string }[] = [
  { value: '7d', label: 'Últimos 7 días' },
  { value: '30d', label: 'Últimos 30 días' },
];

export default function Home() {
  const [selectedHotel, setSelectedHotel] = useState<string>(hotels[0].id);
  const [range, setRange] = useState<RangeOption>('30d');
  const [seed, setSeed] = useState<string | undefined>();
  const [data, setData] = useState<MetricsResponse | undefined>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const rangeLabel = useMemo(() => ranges.find((r) => r.value === range)?.label ?? '', [range]);
  const hotelName = useMemo(() => hotels.find((h) => h.id === selectedHotel)?.label ?? 'Hotel', [selectedHotel]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storedHotel = window.localStorage.getItem('paraty-hotel');
    if (storedHotel && hotels.some((h) => h.id === storedHotel)) {
      setSelectedHotel(storedHotel);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('paraty-hotel', selectedHotel);
    }
  }, [selectedHotel]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    fetchMetrics(selectedHotel, range, seed)
      .then((res) => {
        if (!mounted) return;
        setData(res);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Error inesperado');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [selectedHotel, range, seed]);

  const handleRefresh = () => {
    setSeed(`${Date.now()}`);
  };

  return (
    <>
      <Head>
        <title>Paraty Tech · Dashboard Analítico Premium</title>
        <meta name="description" content="Dashboard premium de datos hoteleros Paraty" />
      </Head>
      <Header isMenuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} />
      <Hero hotelName={hotelName} seed={data?.seed ?? seed} />
      <main>
        <section className="rb-controls">
          <div className="rb-control-bar">
            <div className="rb-select">
              <label htmlFor="hotel">Hotel</label>
              <select
                id="hotel"
                value={selectedHotel}
                onChange={(e) => setSelectedHotel(e.target.value)}
                aria-label="Seleccionar hotel"
              >
                {hotels.map((hotel) => (
                  <option key={hotel.id} value={hotel.id}>
                    {hotel.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="rb-select">
              <label htmlFor="range">Rango</label>
              <select id="range" value={range} onChange={(e) => setRange(e.target.value as RangeOption)}>
                {ranges.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="rb-refresh">
              <div>
                <p>Demo dinámica</p>
                <small>Seed: {data?.seed ?? seed ?? 'default'}</small>
              </div>
              <motion.button whileTap={{ scale: 0.97 }} onClick={handleRefresh}>
                Refrescar datos demo
              </motion.button>
            </div>
          </div>
        </section>

        <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />

        <section>
          <div className="rb-section-header">
            <div>
              <p className="rb-overline">Dashboard · {hotelName}</p>
              <h2>Visualiza la salud de tu hotel</h2>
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
      </main>
      <Footer />
    </>
  );
}
