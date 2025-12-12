import path from 'path';
import fs from 'fs';
import type { NextApiRequest, NextApiResponse } from 'next';

const loadJson = <T>(filename: string): T => {
  const filePath = path.join(process.cwd(), 'packages', 'backend', 'src', 'data', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data) as T;
};

const normalizeCategory = (category: string) => {
  const lowered = (category || '').toLowerCase();
  if (lowered === 'premium') return 'Premium';
  if (lowered === 'gold') return 'Gold';
  if (lowered === 'silver') return 'Silver';
  return 'Other';
};

const slugify = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const hotelsConfig = loadJson<any[]>('hotels_config.json');
  const ga4AlertsConfig = loadJson<any[]>('ga4_alerts_config.json');

  const list = hotelsConfig.map((hotel) => ({
    id: slugify(hotel.hotelName ?? hotel.HOTEL ?? ''),
    hotelName: hotel.hotelName ?? hotel.HOTEL ?? 'Hotel sin nombre',
    category: normalizeCategory(hotel.category ?? hotel.Categoría ?? ''),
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
    metricHotelId: hotel.metricHotelId ?? slugify(hotel.hotelName ?? hotel.HOTEL ?? ''),
  }));

  const client = list.find((c) => c.id === id);
  if (!client) {
    res.status(404).json({ message: 'Client not found' });
    return;
  }

  const alertConfig = (ga4AlertsConfig as any[]).filter((cfg) => {
    const group = cfg.hotelGroup ?? cfg.HOTELES ?? '';
    return slugify(group) === client.id;
  });

  res.status(200).json({ ...client, alertConfig });
}
