import { v4 as uuid } from 'uuid';
import { Client } from '../models/entities';
import { store } from '../repositories/inMemoryStore';

export const clientService = {
  list: (): Client[] => store.clients,
  create: (name: string, domain: string): Client => {
    const now = new Date();
    const client: Client = { id: uuid(), name, domain, createdAt: now, updatedAt: now };
    store.clients.push(client);
    return client;
  },
  update: (id: string, payload: Partial<Pick<Client, 'name' | 'domain'>>): Client => {
    const client = store.clients.find((c) => c.id === id);
    if (!client) {
      throw new Error('Client not found');
    }
    if (payload.name) client.name = payload.name;
    if (payload.domain) client.domain = payload.domain;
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
