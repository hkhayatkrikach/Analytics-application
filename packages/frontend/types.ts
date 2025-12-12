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
  previousTotals?: { sessions: number; bookings: number; revenue: number };
  deltas?: { sessions: number; bookings: number; revenue: number };
  averageNotSetShare?: number;
  alerts?: Alert[];
  seed?: string;
}

export type ClientCategory = 'Premium' | 'Gold' | 'Silver' | 'Other' | string;

export interface Client {
  id: string;
  hotelName: string;
  category: ClientCategory;
  metricHotelId?: string;
  webAndMotor: boolean;
  onlyMotor: boolean;
  hotelAndFlight: boolean;
  hasUserSource: boolean;
  hasCoMoV2: boolean;
  hasClarity: boolean;
  hasSeoChecklist: boolean;
  hasAnalyticsReview: boolean;
  validationNotes: string;
  webUrl: string;
  hasAlertsConfigured: boolean;
  ga4PropertyId?: string | null;
  gscSiteUrl?: string | null;
  clarityProjectId?: string | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  alertConfig?: ClientAlertConfig[];
}

export interface ClientAlertConfig {
  id: string;
  hotelGroupName: string;
  alertEnabled: boolean;
  alertType: string;
  recipientEmail: string;
  frequency: string;
  comments?: string | null;
}
