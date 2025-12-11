import { v4 as uuid } from 'uuid';
import { store } from '../repositories/inMemoryStore';
import { ClarityMetric, Ga4Metric, GscMetric } from '../models/entities';

const rangeDays = (days: number): { start: Date; end: Date } => {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - days);
  return { start, end };
};

const generateMockGa4 = (clientId: string): Ga4Metric => {
  const { start, end } = rangeDays(1);
  return {
    id: uuid(),
    clientId,
    capturedAt: new Date(),
    periodStart: start,
    periodEnd: end,
    sessions: Math.floor(Math.random() * 500 + 200),
    users: Math.floor(Math.random() * 400 + 150),
    pageviews: Math.floor(Math.random() * 900 + 300),
    notSetTrafficRatio: Math.random() * 0.1,
  };
};

const generateMockGsc = (clientId: string): GscMetric => {
  const { start, end } = rangeDays(1);
  return {
    id: uuid(),
    clientId,
    capturedAt: new Date(),
    periodStart: start,
    periodEnd: end,
    impressions: Math.floor(Math.random() * 4000 + 500),
    clicks: Math.floor(Math.random() * 500 + 60),
    averagePosition: Math.round(Math.random() * 20 * 10) / 10,
    topQueries: ['hotel costa', 'resort booking', 'paraty tech'],
  };
};

const generateMockClarity = (clientId: string): ClarityMetric => {
  const { start, end } = rangeDays(1);
  return {
    id: uuid(),
    clientId,
    capturedAt: new Date(),
    periodStart: start,
    periodEnd: end,
    sessions: Math.floor(Math.random() * 300 + 50),
    heatmapSummary: 'Top clicks around booking CTA (mocked)',
  };
};

export const metricService = {
  // In a real implementation, each method would call the provider API; here we mock.
  fetchAndStore: (clientId: string) => {
    const ga4 = generateMockGa4(clientId);
    const gsc = generateMockGsc(clientId);
    const clarity = generateMockClarity(clientId);

    store.ga4Metrics.push(ga4);
    store.gscMetrics.push(gsc);
    store.clarityMetrics.push(clarity);

    return { ga4, gsc, clarity };
  },
  listGa4: (clientId: string): Ga4Metric[] => store.ga4Metrics.filter((m) => m.clientId === clientId),
  listGsc: (clientId: string): GscMetric[] => store.gscMetrics.filter((m) => m.clientId === clientId),
  listClarity: (clientId: string): ClarityMetric[] =>
    store.clarityMetrics.filter((m) => m.clientId === clientId),
};
