import { v4 as uuid } from 'uuid';
import bcrypt from 'bcryptjs';
import hotelsConfig from '../data/hotels_config.json';
import ga4AlertsConfig from '../data/ga4_alerts_config.json';
import {
  Alert,
  Client,
  ClientAlertConfig,
  ClientIntegration,
  ClarityMetric,
  Ga4Metric,
  GscMetric,
  User,
} from '../models/entities';

interface SeedData {
  users: User[];
  clients: Client[];
  integrations: ClientIntegration[];
  ga4Metrics: Ga4Metric[];
  gscMetrics: GscMetric[];
  clarityMetrics: ClarityMetric[];
  alerts: Alert[];
  clientAlertConfigs: ClientAlertConfig[];
}

const now = new Date();

const normalizeCategory = (category: string): Client['category'] => {
  const lowered = category.trim().toLowerCase();
  if (lowered === 'premium') return 'Premium';
  if (lowered === 'gold') return 'Gold';
  if (lowered === 'silver') return 'Silver';
  return 'Other';
};

const isPremiumOrGold = (category: string) => {
  const normalized = normalizeCategory(category);
  return normalized === 'Premium' || normalized === 'Gold';
};

const mapHotels = (): Client[] =>
  (hotelsConfig as any[])
    .filter((hotel) => isPremiumOrGold(hotel.category))
    .map((hotel) => {
      const nowDate = new Date();
      let domain = '';
      try {
        domain = new URL(hotel.webUrl ?? '').hostname;
      } catch (err) {
        domain = '';
      }
      return {
        id: uuid(),
        hotelName: hotel.hotelName ?? hotel.HOTEL ?? 'Hotel sin nombre',
        category: normalizeCategory(hotel.category ?? hotel.Categoría ?? 'Other'),
        webAndMotor: Boolean(hotel.webAndMotor ?? hotel['Web + Motor']),
        onlyMotor: Boolean(hotel.onlyMotor ?? hotel.Motor),
        hotelAndFlight: Boolean(hotel.hotelAndFlight ?? hotel['Hotel + Vuelo']),
        hasUserSource: Boolean(hotel.hasUserSource ?? hotel['Fuente de Usuario']),
        hasCoMoV2: Boolean(hotel.hasCoMoV2 ?? hotel.CoMoV2),
        hasClarity: Boolean(hotel.hasClarity ?? hotel.Clarity),
        hasSeoChecklist: Boolean(hotel.hasSeoChecklist ?? hotel['Checklist SEO']),
        hasAnalyticsReview: Boolean(hotel.hasAnalyticsReview ?? hotel['Revisión Analytics']),
        validationNotes: hotel.validationNotes ?? hotel.Validación ?? '',
        webUrl: hotel.webUrl ?? hotel['URL WEB'] ?? '',
        hasAlertsConfigured: Boolean(hotel.hasAlertsConfigured ?? hotel['¿Tiene Alertas Configuradas?']),
        ga4PropertyId: hotel.ga4PropertyId ?? null,
        gscSiteUrl: hotel.gscSiteUrl ?? null,
        clarityProjectId: hotel.clarityProjectId ?? null,
        createdAt: nowDate,
        updatedAt: nowDate,
      } as Client;
    });

const mapAlertConfigs = (): ClientAlertConfig[] =>
  (ga4AlertsConfig as any[]).map((row) => ({
    id: uuid(),
    hotelGroupName: row.hotelGroup ?? row.HOTELES ?? 'N/A',
    alertEnabled: Boolean(row.alertEnabled ?? row.ALERTA),
    alertType: row.alertType ?? row['ALERTA.1'] ?? 'Alerta GA4',
    recipientEmail: row.recipientEmail ?? row.Correo ?? '',
    frequency: row.frequency ?? row.FRECUENCIA ?? 'Semanal',
    comments: row.comments ?? row.COMENTARIOS ?? null,
  }));

const seed: SeedData = {
  users: [],
  clients: mapHotels(),
  integrations: [],
  ga4Metrics: [],
  gscMetrics: [],
  clarityMetrics: [],
  alerts: [],
  clientAlertConfigs: mapAlertConfigs(),
};

// Create an initial admin with password "admin123" for local testing.
const adminPassword = bcrypt.hashSync('admin123', 10);
seed.users.push({
  id: uuid(),
  email: 'admin@paraty.test',
  passwordHash: adminPassword,
  clientIds: seed.clients.map((c) => c.id),
  createdAt: now,
});

export const store: SeedData = seed;
