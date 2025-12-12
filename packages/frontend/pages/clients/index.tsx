import { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import NavigationTiles from '../../components/NavigationTiles';
import SectionIntro from '../../components/SectionIntro';
import { useClientContext } from '../../context/ClientContext';

const badgeClass = (category: string) => (category.toLowerCase() === 'premium' ? 'rb-badge' : 'rb-badge rb-pill');

const Flag = ({ label, active }: { label: string; active: boolean }) => (
  <span className={`rb-flag ${active ? 'rb-flag--on' : 'rb-flag--off'}`}>{active ? '●' : '○'} {label}</span>
);

export default function ClientsPage() {
  const router = useRouter();
  const { clients, loading, error } = useClientContext();
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Premium' | 'Gold'>('All');

  const filteredClients = useMemo(() => {
    if (categoryFilter === 'All') return clients;
    return clients.filter((c) => c.category.toLowerCase() === categoryFilter.toLowerCase());
  }, [clients, categoryFilter]);

  return (
    <Layout title="Clientes · Premium & Gold" description="Catálogo único de clientes premium/gold y su estado de implementación.">
      <SectionIntro
        eyebrow="Clientes prioritarios"
        title="Portfolio Premium & Gold"
        subtitle="Visibilidad centralizada de clientes estratégicos. Controla Clarity, CoMoV2, checklist SEO y alertas en producción."
        rightSlot={
          <select
            className="rb-input"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'All' | 'Premium' | 'Gold')}
          >
            <option value="All">Todas</option>
            <option value="Premium">Premium</option>
            <option value="Gold">Gold</option>
          </select>
        }
      />

      <section className="rb-section">
        <div className="rb-card rb-card--panel">
          <div className="rb-card__header">
            <div>
              <p className="rb-overline">Hoteles activos</p>
              <h3>Clientes Premium & Gold</h3>
            </div>
            <div className="rb-badge">
              {filteredClients.length} / {clients.length || 0} visibles
            </div>
          </div>
          {error ? (
            <div className="rb-alerts rb-alerts--empty">{error}</div>
          ) : loading ? (
            <div className="skeleton skeleton--table" />
          ) : (
            <div className="rb-table rb-table--compact rb-table__clients">
              <div className="rb-table__head rb-table__head--five">
                <span>Hotel</span>
                <span>Categoría</span>
                <span>Flags</span>
                <span>Alertas</span>
                <span>Web</span>
              </div>
              <div className="rb-table__body">
                {filteredClients.map((client) => (
                  <div
                    className="rb-table__row rb-table__row--five rb-table__row--link"
                    key={client.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => router.push(`/clients/${client.id}`)}
                    onKeyDown={(e) => e.key === 'Enter' && router.push(`/clients/${client.id}`)}
                  >
                    <span>{client.hotelName}</span>
                    <span>
                      <span className={badgeClass(client.category)}>{client.category}</span>
                    </span>
                    <span className="rb-flag-stack">
                      <Flag label="Clarity" active={client.hasClarity} />
                      <Flag label="CoMoV2" active={client.hasCoMoV2} />
                      <Flag label="SEO" active={client.hasSeoChecklist} />
                      <Flag label="Analytics" active={client.hasAnalyticsReview} />
                    </span>
                    <span>
                      <Flag label="Alertas" active={client.hasAlertsConfigured} />
                    </span>
                    <span>
                      {client.webUrl ? (
                        <a className="rb-link" href={client.webUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                          Visitar
                        </a>
                      ) : (
                        '—'
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="rb-section">
        <NavigationTiles currentPath="/clients" />
      </section>
    </Layout>
  );
}
