import { Router } from 'express';
import { alertService } from '../services/alertService';
import { requireAuth } from './middleware';

export const alertRoutes = Router();

alertRoutes.use(requireAuth);

alertRoutes.get('/:clientId', (req, res) => {
  res.json(alertService.list(req.params.clientId));
});

alertRoutes.post('/:clientId/evaluate', (req, res) => {
  const alert = alertService.evaluateMissingData(req.params.clientId);
  res.json({ created: alert });
});

alertRoutes.post('/:alertId/resolve', (req, res) => {
  try {
    const alert = alertService.resolve(req.params.alertId);
    res.json(alert);
  } catch (error) {
    res.status(404).json({ message: (error as Error).message });
  }
});
