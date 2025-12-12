import { RangeOption } from '../types';

export const HOTEL_OPTIONS = [
  { id: 'oasis_cancun', label: 'Oasis Cancún' },
  { id: 'oasis_tenerife', label: 'Oasis Tenerife' },
  { id: 'oasis_malaga', label: 'Oasis Málaga' },
];

export const RANGE_OPTIONS: { value: RangeOption; label: string }[] = [
  { value: '7d', label: 'Últimos 7 días' },
  { value: '30d', label: 'Últimos 30 días' },
];

export const NAV_ITEMS = [
  { href: '/', label: 'Overview', description: 'Pulso general del hotel' },
  { href: '/ga4', label: 'GA4', description: 'Sesiones, ingresos y engagement' },
  { href: '/search-console', label: 'Search Console', description: 'SEO & intención de búsqueda' },
  { href: '/clarity', label: 'Clarity', description: 'UX insights y mapas de calor' },
  { href: '/alertas', label: 'Alertas', description: 'Reglas activas y salud técnica' },
  { href: '/configuracion', label: 'Configuración', description: 'Preferencias del cliente' },
  { href: '/clients', label: 'Clientes', description: 'Premium & Gold visibles en la plataforma' },
];

export const findHotelLabel = (id: string) => HOTEL_OPTIONS.find((h) => h.id === id)?.label ?? 'Hotel';
