import { Router } from 'express';
import { clientService } from '../services/clientService';
import { integrationService } from '../services/integrationService';
import { store } from '../repositories/inMemoryStore';
import { requireAuth, AuthRequest } from './middleware';

export const clientRoutes = Router();

// Public listing for Premium/Gold customers with optional category filter
clientRoutes.get('/', (req, res) => {
  const { category } = req.query;
  const clients = clientService.list(typeof category === 'string' ? category : undefined);
  res.json(clients);
});

// Public detail endpoint exposing alert config mapping
clientRoutes.get('/:id', (req, res) => {
  const { id } = req.params;
  const client = clientService.list().find((c) => c.id === id);
  if (!client) {
    res.status(404).json({ message: 'Client not found' });
    return;
  }
  const alertConfig = store.clientAlertConfigs.filter(
    (cfg) => cfg.hotelGroupName.toLowerCase() === client.hotelName.toLowerCase(),
  );
  res.json({ ...client, alertConfig });
});

// Authenticated routes for managing clients/integrations
clientRoutes.use(requireAuth);

clientRoutes.post('/', (req: AuthRequest, res) => {
  const { hotelName, webUrl, category } = req.body;
  try {
    const client = clientService.create(hotelName, webUrl, category);
    if (req.user) {
      clientService.attachUser(req.user.userId, client.id);
    }
    res.status(201).json(client);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});

clientRoutes.put('/:id', (req, res) => {
  const { id } = req.params;
  const { hotelName, webUrl, category, hasClarity, hasSeoChecklist, hasAnalyticsReview, hasAlertsConfigured } =
    req.body;
  try {
    const client = clientService.update(id, {
      hotelName,
      webUrl,
      category,
      hasClarity,
      hasSeoChecklist,
      hasAnalyticsReview,
      hasAlertsConfigured,
    });
    res.json(client);
  } catch (error) {
    res.status(404).json({ message: (error as Error).message });
  }
});

clientRoutes.delete('/:id', (req, res) => {
  const { id } = req.params;
  try {
    clientService.remove(id);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: (error as Error).message });
  }
});

clientRoutes.post('/:id/integrations/:type', (req, res) => {
  const { id, type } = req.params;
  try {
    const integration = integrationService.upsertIntegration(id, type as any, req.body || {});
    res.json(integration);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});

clientRoutes.get('/:id/integrations', (req, res) => {
  const { id } = req.params;
  res.json(integrationService.listByClient(id));
});
