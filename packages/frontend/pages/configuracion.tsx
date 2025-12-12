import { useEffect, useState } from 'react';
import ControlBar from '../components/ControlBar';
import DashboardKPIs from '../components/DashboardKPIs';
import Layout from '../components/Layout';
import SectionIntro from '../components/SectionIntro';
import { HOTEL_OPTIONS, RANGE_OPTIONS } from '../lib/dashboardConfig';
import { useDashboardSelection, useMetricsData } from '../lib/useDashboardData';
import { RangeOption } from '../types';
import { useClientContext } from '../context/ClientContext';

export default function ConfiguracionPage() {
  const { selectedClient, range, setRange, seed, refreshSeed, rangeLabel } = useDashboardSelection('30d');
  const { data, loading, error } = useMetricsData(selectedClient?.metricHotelId, range, seed);
  const hotelName = selectedClient?.hotelName ?? 'Hotel';
  const { setSelectedClientId } = useClientContext();

  const [preferredHotel, setPreferredHotel] = useState<string>(HOTEL_OPTIONS[0].id);
  const [preferredRange, setPreferredRange] = useState<RangeOption>('30d');
  const [status, setStatus] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storedHotel = window.localStorage.getItem('paraty-preferred-hotel');
    const storedRange = window.localStorage.getItem('paraty-preferred-range') as RangeOption | null;
    if (storedHotel && HOTEL_OPTIONS.some((h) => h.id === storedHotel)) {
      setPreferredHotel(storedHotel);
    }
    if (storedRange && RANGE_OPTIONS.some((r) => r.value === storedRange)) {
      setPreferredRange(storedRange);
    }
  }, []);

  const savePreferences = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('paraty-preferred-hotel', preferredHotel);
    window.localStorage.setItem('paraty-preferred-range', preferredRange);
    // también actualizamos la selección activa para que la experiencia sea inmediata
    setSelectedClientId(preferredHotel);
    setRange(preferredRange);
    setStatus('Preferencias guardadas y aplicadas');
  };

  const resetPreferences = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem('paraty-preferred-hotel');
    window.localStorage.removeItem('paraty-preferred-range');
    setStatus('Preferencias restablecidas');
  };

  return (
    <Layout
      title="Configuración · Paraty Analytics"
      description="Ajusta la experiencia visual y preferencias por hotel/rango."
    >
      <SectionIntro
        eyebrow="Configuración del cliente"
        title="Personaliza tu vista premium"
        subtitle="Define hotel y rango preferidos; la app recordará tu contexto y aplicará la estética de agencia en todas las secciones."
        rightSlot={<div className="rb-badge">Activo · {hotelName}</div>}
      />

      <ControlBar range={range} onRangeChange={setRange} seed={data?.seed ?? seed} onRefreshSeed={refreshSeed} />

      <section className="rb-section rb-section--form">
        <div className="rb-card rb-card--panel">
          <div className="rb-card__header">
            <div>
              <p className="rb-overline">Preferencias</p>
              <h3>Contexto predeterminado</h3>
            </div>
            {status ? <span className="rb-status">{status}</span> : null}
          </div>
          <div className="rb-form">
            <label htmlFor="preferred-hotel">Hotel preferido</label>
            <select
              id="preferred-hotel"
              value={preferredHotel}
              onChange={(e) => setPreferredHotel(e.target.value)}
              className="rb-input"
            >
              {HOTEL_OPTIONS.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.label}
                </option>
              ))}
            </select>

            <label htmlFor="preferred-range">Rango preferido</label>
            <select
              id="preferred-range"
              value={preferredRange}
              onChange={(e) => setPreferredRange(e.target.value as RangeOption)}
              className="rb-input"
            >
              {RANGE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <div className="rb-form__actions">
              <button type="button" className="rb-btn" onClick={savePreferences}>
                Guardar preferencias
              </button>
              <button type="button" className="rb-btn rb-btn--ghost" onClick={resetPreferences}>
                Restablecer
              </button>
            </div>
          </div>
        </div>
        <div className="rb-card rb-card--panel">
          <div className="rb-card__header">
            <div>
              <p className="rb-overline">Previsualización</p>
              <h3>Impacto en KPIs</h3>
            </div>
            <span className="rb-dates">{rangeLabel}</span>
          </div>
          {error ? (
            <div className="rb-alerts rb-alerts--empty">{error}</div>
          ) : (
            <DashboardKPIs data={data} loading={loading} rangeLabel={rangeLabel} />
          )}
          <p className="rb-helper">
            La selección de hotel y rango se reutiliza en todas las vistas (Overview, GA4, Search Console, Clarity, Alertas).
            El modo demo refresca datos mock con el botón superior.
          </p>
        </div>
      </section>
    </Layout>
  );
}
