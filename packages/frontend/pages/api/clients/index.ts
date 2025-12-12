import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const loadHotels = () => {
  const filePath = path.join(process.cwd(), 'packages', 'backend', 'src', 'data', 'hotels_config.json');
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data) as any[];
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
  const { category } = req.query;
  const items = loadHotels()
    .filter((h) => {
      const cat = normalizeCategory(h.category ?? h.Categoría ?? '');
      if (category) return cat.toLowerCase() === String(category).toLowerCase();
      return cat === 'Premium' || cat === 'Gold';
    })
    .map((hotel) => {
      const normalizedCategory = normalizeCategory(hotel.category ?? hotel.Categoría ?? '');
      return {
        id: slugify(hotel.hotelName ?? hotel.HOTEL ?? crypto.randomUUID()),
        hotelName: hotel.hotelName ?? hotel.HOTEL ?? 'Hotel sin nombre',
        category: normalizedCategory,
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
      };
    });

  res.status(200).json(items);
}
