import { v4 as uuid } from 'uuid';
import {
  Alert,
  Client,
  ClientIntegration,
  ClarityMetric,
  Ga4Metric,
  GscMetric,
  User,
} from '../models/entities';
import bcrypt from 'bcryptjs';

interface SeedData {
  users: User[];
  clients: Client[];
  integrations: ClientIntegration[];
  ga4Metrics: Ga4Metric[];
  gscMetrics: GscMetric[];
  clarityMetrics: ClarityMetric[];
  alerts: Alert[];
}

const now = new Date();

const seed: SeedData = {
  users: [],
  clients: [
    {
      id: uuid(),
      name: 'Demo Hotel Marbella',
      domain: 'demo-marabella.com',
      createdAt: now,
      updatedAt: now,
    },
  ],
  integrations: [],
  ga4Metrics: [],
  gscMetrics: [],
  clarityMetrics: [],
  alerts: [],
};

// Create an initial admin with password "admin123" for local testing.
const adminPassword = bcrypt.hashSync('admin123', 10);
seed.users.push({
  id: uuid(),
  email: 'admin@paraty.test',
  passwordHash: adminPassword,
  clientIds: seed.clients.map((c) => c.id),
  createdAt: now,
});

export const store: SeedData = seed;
