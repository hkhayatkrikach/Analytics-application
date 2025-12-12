import { v4 as uuid } from 'uuid';
import { Client, ClientCategory } from '../models/entities';
import { store } from '../repositories/inMemoryStore';

const ALLOWED_CATEGORIES: ClientCategory[] = ['Premium', 'Gold'];

const filterByCategory = (category?: string) => {
  if (!category) return store.clients.filter((c) => ALLOWED_CATEGORIES.includes(c.category));
  const normalized = category.trim().toLowerCase();
  return store.clients.filter(
    (c) => ALLOWED_CATEGORIES.includes(c.category) && c.category.toLowerCase() === normalized,
  );
};

export const clientService = {
  list: (category?: string): Client[] => filterByCategory(category),
  create: (hotelName: string, webUrl: string, category: ClientCategory = 'Other'): Client => {
    const now = new Date();
    const client: Client = {
      id: uuid(),
      hotelName,
      category,
      webAndMotor: false,
      onlyMotor: false,
      hotelAndFlight: false,
      hasUserSource: false,
      hasCoMoV2: false,
      hasClarity: false,
      hasSeoChecklist: false,
      hasAnalyticsReview: false,
      validationNotes: '',
      webUrl,
      hasAlertsConfigured: false,
      ga4PropertyId: null,
      gscSiteUrl: null,
      clarityProjectId: null,
      createdAt: now,
      updatedAt: now,
    };
    store.clients.push(client);
    return client;
  },
  update: (
    id: string,
    payload: Partial<
      Pick<
        Client,
        | 'hotelName'
        | 'webUrl'
        | 'category'
        | 'hasClarity'
        | 'hasSeoChecklist'
        | 'hasAnalyticsReview'
        | 'hasAlertsConfigured'
      >
    >,
  ): Client => {
    const client = store.clients.find((c) => c.id === id);
    if (!client) {
      throw new Error('Client not found');
    }
    if (payload.hotelName) client.hotelName = payload.hotelName;
    if (payload.webUrl) client.webUrl = payload.webUrl;
    if (payload.category) client.category = payload.category;
    if (typeof payload.hasClarity === 'boolean') client.hasClarity = payload.hasClarity;
    if (typeof payload.hasSeoChecklist === 'boolean') client.hasSeoChecklist = payload.hasSeoChecklist;
    if (typeof payload.hasAnalyticsReview === 'boolean') client.hasAnalyticsReview = payload.hasAnalyticsReview;
    if (typeof payload.hasAlertsConfigured === 'boolean') client.hasAlertsConfigured = payload.hasAlertsConfigured;
    client.updatedAt = new Date();
    return client;
  },
  remove: (id: string): void => {
    const index = store.clients.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error('Client not found');
    }
    store.clients.splice(index, 1);
  },
  attachUser: (userId: string, clientId: string): void => {
    const user = store.users.find((u) => u.id === userId);
    const client = store.clients.find((c) => c.id === clientId);
    if (!user || !client) {
      throw new Error('User or client not found');
    }
    if (!user.clientIds.includes(clientId)) {
      user.clientIds.push(clientId);
    }
  },
};
