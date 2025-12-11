export type RangeOption = '7d' | '30d';

export interface Alert {
  type: 'error' | 'warning';
  message: string;
}

export interface MetricEntry {
  date: string;
  sessions: number;
  bookings: number;
  revenue: number;
  notSetShare: number;
}

export interface MetricsResponse {
  hotelId: string;
  hotelName: string;
  dateRange: { start: string; end: string; days: number };
  metrics: MetricEntry[];
  totals: { sessions: number; bookings: number; revenue: number };
  alerts?: Alert[];
  seed?: string;
}
