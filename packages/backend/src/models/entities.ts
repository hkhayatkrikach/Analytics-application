export type IntegrationType = 'GA4' | 'GSC' | 'CLARITY';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  clientIds: string[]; // Multi-tenant: which clients the user can access
  createdAt: Date;
}

export interface Client {
  id: string;
  name: string;
  domain: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientIntegration {
  id: string;
  clientId: string;
  type: IntegrationType;
  credentials: Record<string, string>;
  createdAt: Date;
}

export interface BaseMetric {
  id: string;
  clientId: string;
  capturedAt: Date;
  periodStart: Date;
  periodEnd: Date;
}

export interface Ga4Metric extends BaseMetric {
  sessions: number;
  users: number;
  pageviews: number;
  notSetTrafficRatio: number;
}

export interface GscMetric extends BaseMetric {
  impressions: number;
  clicks: number;
  averagePosition: number;
  topQueries: string[];
}

export interface ClarityMetric extends BaseMetric {
  sessions: number;
  heatmapSummary: string;
}

export type AlertType =
  | 'MISSING_DATA'
  | 'NOT_SET_SPIKE'
  | 'SESSION_DROP'
  | 'CONVERSION_DROP';

export interface Alert {
  id: string;
  clientId: string;
  type: AlertType;
  message: string;
  detectedAt: Date;
  resolved: boolean;
}
