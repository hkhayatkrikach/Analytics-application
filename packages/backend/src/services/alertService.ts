import { v4 as uuid } from 'uuid';
import { Alert, AlertType } from '../models/entities';
import { store } from '../repositories/inMemoryStore';

export const alertService = {
  list: (clientId: string): Alert[] => store.alerts.filter((a) => a.clientId === clientId),
  create: (clientId: string, type: AlertType, message: string): Alert => {
    const alert: Alert = {
      id: uuid(),
      clientId,
      type,
      message,
      detectedAt: new Date(),
      resolved: false,
    };
    store.alerts.push(alert);
    return alert;
  },
  resolve: (alertId: string): Alert => {
    const alert = store.alerts.find((a) => a.id === alertId);
    if (!alert) {
      throw new Error('Alert not found');
    }
    alert.resolved = true;
    return alert;
  },
  evaluateMissingData: (clientId: string): Alert | undefined => {
    const hasData =
      store.ga4Metrics.some((m) => m.clientId === clientId) &&
      store.gscMetrics.some((m) => m.clientId === clientId);
    if (!hasData) {
      return alertService.create(clientId, 'MISSING_DATA', 'No GA4/GSC data ingested yet');
    }
    return undefined;
  },
  // Placeholder for future channels (email, Slack, etc.)
  dispatchNotification: (_alert: Alert): void => {
    // No-op in MVP; hook for integrations.
  },
};
