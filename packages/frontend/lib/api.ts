import { MetricsResponse, RangeOption } from '../types';

export const fetchMetrics = async (hotelId: string, range: RangeOption, seed?: string): Promise<MetricsResponse> => {
  const params = new URLSearchParams({ hotelId, range });
  if (seed) params.set('seed', seed);
  const res = await fetch(`/api/metrics?${params.toString()}`);
  if (!res.ok) {
    throw new Error('No se pudo cargar el dashboard');
  }
  return res.json();
};
