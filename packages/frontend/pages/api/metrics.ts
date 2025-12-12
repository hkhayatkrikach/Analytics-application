import { NextApiRequest, NextApiResponse } from 'next';
import { Alert, MetricsResponse, MetricEntry } from '../../types';

// Simple seeded PRNG (mulberry32) to keep mock data deterministic per seed/hotel/range
const mulberry32 = (seed: number) => {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const hashSeed = (seed: string): number => {
  let h = 1779033703;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
};

const hotels: Record<
  string,
  { name: string; baseSessions: number; variance: number; bookingRate: number; avgBooking: number }
> = {
  oasis_cancun: {
    name: 'Oasis Cancún',
    baseSessions: 1200,
    variance: 350,
    bookingRate: 0.02,
    avgBooking: 220,
  },
  oasis_tenerife: {
    name: 'Oasis Tenerife',
    baseSessions: 900,
    variance: 250,
    bookingRate: 0.028,
    avgBooking: 250,
  },
  oasis_malaga: {
    name: 'Oasis Málaga',
    baseSessions: 750,
    variance: 200,
    bookingRate: 0.03,
    avgBooking: 180,
  },
};

const getDateStrings = (days: number) => {
  const dates: string[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
};

const generateMetrics = (hotelId: string, days: number, seed: string) => {
  const hotel = hotels[hotelId] ?? hotels.oasis_cancun;
  const rng = mulberry32(hashSeed(`${seed}-${hotelId}-${days}`));
  const dates = getDateStrings(days);
  const metrics: MetricEntry[] = [];
  let totalSessions = 0;
  let totalBookings = 0;
  let totalRevenue = 0;
  let notSetAccumulator = 0;

  dates.forEach((date, index) => {
    const dailyFactor = 0.8 + rng() * 0.6;
    let sessions = Math.max(0, Math.round(hotel.baseSessions * dailyFactor + rng() * hotel.variance));
    // Introduce rare zeros to trigger the tracking alert when the seed leads to it
    if (rng() < 0.05) {
      sessions = 0;
    }
    const bookings = Math.max(0, Math.round(sessions * hotel.bookingRate + rng() * 5));
    const revenue = Math.round(bookings * hotel.avgBooking + rng() * 250);
    const notSetShare = Number((0.05 + rng() * 0.35).toFixed(2));

    metrics.push({ date, sessions, bookings, revenue, notSetShare });
    totalSessions += sessions;
    totalBookings += bookings;
    totalRevenue += revenue;
    notSetAccumulator += notSetShare;
  });

  const averageNotSetShare = metrics.length ? notSetAccumulator / metrics.length : 0;

  return { metrics, totals: { sessions: totalSessions, bookings: totalBookings, revenue: totalRevenue }, averageNotSetShare };
};

const buildAlerts = (
  current: { metrics: MetricEntry[]; totals: { sessions: number; bookings: number; revenue: number }; averageNotSetShare: number },
  previous: { totals: { bookings: number } },
): Alert[] => {
  const alerts: Alert[] = [];
  const hasZeroSessions = current.metrics.some((m) => m.sessions === 0);
  if (hasZeroSessions) {
    alerts.push({ type: 'error', message: 'Se han detectado días con cero sesiones. Posible problema de tracking.' });
  }

  if (previous.totals.bookings > 0 && current.totals.bookings < previous.totals.bookings * 0.5) {
    alerts.push({ type: 'warning', message: 'Caída significativa de reservas respecto al periodo anterior.' });
  }

  if (current.averageNotSetShare > 0.3) {
    alerts.push({ type: 'warning', message: "Aumento anormal de tráfico 'not set'. Revisa etiquetado." });
  }

  return alerts;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<MetricsResponse | { error: string }>) {
  const { range = '30d', hotelId = 'oasis_cancun', seed = 'default-seed' } = req.query;
  const days = range === '7d' ? 7 : 30;
  const hotel = hotels[hotelId as string] ?? hotels.oasis_cancun;
  const currentSeed = String(seed);

  const currentPeriod = generateMetrics(hotelId as string, days, `${currentSeed}-current`);
  const previousPeriod = generateMetrics(hotelId as string, days, `${currentSeed}-previous`);
  const alerts = buildAlerts(currentPeriod, previousPeriod);

  const computeDelta = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return Number(((current / previous) - 1).toFixed(3));
  };

  const deltas = {
    sessions: computeDelta(currentPeriod.totals.sessions, previousPeriod.totals.sessions),
    bookings: computeDelta(currentPeriod.totals.bookings, previousPeriod.totals.bookings),
    revenue: computeDelta(currentPeriod.totals.revenue, previousPeriod.totals.revenue),
  };

  const dateRange = {
    start: currentPeriod.metrics[0]?.date ?? '',
    end: currentPeriod.metrics[currentPeriod.metrics.length - 1]?.date ?? '',
    days,
  };

  const response: MetricsResponse = {
    hotelId: hotelId as string,
    hotelName: hotel.name,
    dateRange,
    metrics: currentPeriod.metrics,
    totals: currentPeriod.totals,
    previousTotals: previousPeriod.totals,
    deltas,
    averageNotSetShare: currentPeriod.averageNotSetShare,
    alerts,
    seed: currentSeed,
  };

  res.status(200).json(response);
}
