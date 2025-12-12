/* eslint-disable no-console */
import fs from 'fs';
import path from 'path';
import { v4 as uuid } from 'uuid';

type HotelRow = {
  hotelName: string;
  category: string;
  [key: string]: any;
};

type AlertRow = {
  hotelGroup: string;
  alertEnabled: boolean;
  alertType: string;
  recipientEmail: string;
  frequency: string;
  comments?: string;
};

const dataDir = path.resolve(__dirname, '../data');

const loadJson = <T>(file: string): T => {
  const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
  return JSON.parse(content) as T;
};

const allowedCategories = ['premium', 'gold'];

const run = () => {
  const hotels = loadJson<HotelRow[]>('hotels_config.json');
  const alerts = loadJson<AlertRow[]>('ga4_alerts_config.json');

  const filtered = hotels.filter((h) => allowedCategories.includes((h.category ?? '').toLowerCase()));
  console.log(`Found ${filtered.length} Premium/Gold hotels (of ${hotels.length} total).`);

  const normalized = filtered.map((hotel) => ({
    id: uuid(),
    hotelName: hotel.hotelName ?? hotel.HOTEL,
    category: hotel.category,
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
  }));

  console.log('\nPreview of normalized clients (ready for DB insert):');
  console.table(normalized.map((h) => ({ hotelName: h.hotelName, category: h.category, webUrl: h.webUrl })));

  const normalizedAlerts = alerts.map((row) => ({
    id: uuid(),
    hotelGroupName: row.hotelGroup ?? row.HOTELES,
    alertEnabled: Boolean(row.alertEnabled ?? row.ALERTA),
    alertType: row.alertType ?? row['ALERTA.1'],
    recipientEmail: row.recipientEmail ?? row.Correo,
    frequency: row.frequency ?? row.FRECUENCIA,
    comments: row.comments ?? row.COMENTARIOS,
  }));

  console.log('\nPreview of GA4 alert configs:');
  console.table(normalizedAlerts.map((a) => ({ hotelGroupName: a.hotelGroupName, alertType: a.alertType })));

  console.log('\nPersist these rows into your DB (e.g., PostgreSQL via Prisma/TypeORM).');
};

run();
