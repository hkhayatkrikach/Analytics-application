import { v4 as uuid } from 'uuid';
import { ClientIntegration, IntegrationType } from '../models/entities';
import { store } from '../repositories/inMemoryStore';

export const integrationService = {
  listByClient: (clientId: string): ClientIntegration[] =>
    store.integrations.filter((i) => i.clientId === clientId),
  upsertIntegration: (
    clientId: string,
    type: IntegrationType,
    credentials: Record<string, string>
  ): ClientIntegration => {
    const existing = store.integrations.find((i) => i.clientId === clientId && i.type === type);
    if (existing) {
      existing.credentials = credentials;
      return existing;
    }
    const integration: ClientIntegration = {
      id: uuid(),
      clientId,
      type,
      credentials,
      createdAt: new Date(),
    };
    store.integrations.push(integration);
    return integration;
  },
};
