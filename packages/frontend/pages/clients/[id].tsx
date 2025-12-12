import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import SectionIntro from '../../components/SectionIntro';
import { fetchClientDetail } from '../../lib/clientApi';
import { Client } from '../../types';

const FlagRow = ({ label, value }: { label: string; value: boolean }) => (
  <div className="rb-flag-row">
    <span>{label}</span>
    <span className={`rb-flag ${value ? 'rb-flag--on' : 'rb-flag--off'}`}>{value ? 'Activo' : 'Pendiente'}</span>
  </div>
);

export default function ClientDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    setLoading(true);
    setError(null);
    fetchClientDetail(id)
      .then(setClient)
      .catch((err) => setError(err instanceof Error ? err.message : 'Error inesperado'))
      .finally(() => setLoading(false));
  }, [id]);

  const alertConfig = client?.alertConfig ?? [];

  return (
    <Layout
      title={client ? `${client.hotelName} · Detalle` : 'Detalle de cliente'}
      description="Detalle de flags técnicos y configuración de alertas GA4."
    >
      <SectionIntro
        eyebrow="Detalle de cliente"
        title={client?.hotelName ?? 'Cargando...'}
        subtitle="Estado de integraciones clave (Clarity, CoMo, SEO, Analytics) y configuración de alertas GA4."
        rightSlot={client ? <span className="rb-badge">{client.category}</span> : null}
      />

      <section className="rb-section">
        {error ? (
          <div className="rb-alerts rb-alerts--empty">{error}</div>
        ) : loading ? (
          <div className="skeleton skeleton--table" />
        ) : client ? (
          <div className="rb-grid rb-grid--two">
            <div className="rb-card rb-card--panel">
              <div className="rb-card__header">
                <div>
                  <p className="rb-overline">Ficha</p>
                  <h3>Datos principales</h3>
                </div>
                <span className="rb-dates">{client.webUrl || 'Sin URL'}</span>
              </div>
              <div className="rb-list">
                <div className="rb-flag-row">
                  <span>Web</span>
                  {client.webUrl ? (
                    <a className="rb-link" href={client.webUrl} target="_blank" rel="noreferrer">
                      Visitar
                    </a>
                  ) : (
                    '—'
                  )}
                </div>
                <FlagRow label="Clarity" value={client.hasClarity} />
                <FlagRow label="CoMoV2" value={client.hasCoMoV2} />
                <FlagRow label="Checklist SEO" value={client.hasSeoChecklist} />
                <FlagRow label="Revisión Analytics" value={client.hasAnalyticsReview} />
                <FlagRow label="Alertas configuradas" value={client.hasAlertsConfigured} />
              </div>
            </div>

            <div className="rb-card rb-card--panel">
              <div className="rb-card__header">
                <div>
                  <p className="rb-overline">Alertas GA4</p>
                  <h3>Configuración</h3>
                </div>
                <span className="rb-dates">{alertConfig.length} definidas</span>
              </div>
              {alertConfig.length === 0 ? (
                <div className="rb-alerts rb-alerts--empty">Sin alertas configuradas para este cliente.</div>
              ) : (
                <ul className="rb-list">
                  {alertConfig.map((cfg) => (
                    <li key={cfg.id}>
                      <strong>{cfg.alertType}</strong>
                      <span className="rb-flag rb-flag--on">{cfg.frequency}</span>
                      <div className="rb-meta">
                        Enviar a: {cfg.recipientEmail || '—'} · {cfg.alertEnabled ? 'Activa' : 'Inactiva'}
                        {cfg.comments ? ` · ${cfg.comments}` : ''}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : null}
      </section>
    </Layout>
  );
}
