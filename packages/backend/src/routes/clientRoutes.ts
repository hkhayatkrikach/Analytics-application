import { Router } from 'express';
import { clientService } from '../services/clientService';
import { integrationService } from '../services/integrationService';
import { requireAuth, AuthRequest } from './middleware';

export const clientRoutes = Router();

clientRoutes.use(requireAuth);

clientRoutes.get('/', (_req, res) => {
  res.json(clientService.list());
});

clientRoutes.post('/', (req: AuthRequest, res) => {
  const { name, domain } = req.body;
  try {
    const client = clientService.create(name, domain);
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
  const { name, domain } = req.body;
  try {
    const client = clientService.update(id, { name, domain });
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
