import { Router } from 'express';
import { metricService } from '../services/metricService';
import { requireAuth } from './middleware';
import { alertService } from '../services/alertService';

export const metricRoutes = Router();

metricRoutes.use(requireAuth);

metricRoutes.post('/:clientId/fetch', (req, res) => {
  const { clientId } = req.params;
  const result = metricService.fetchAndStore(clientId);
  alertService.evaluateMissingData(clientId);
  res.json(result);
});

metricRoutes.get('/:clientId/ga4', (req, res) => {
  res.json(metricService.listGa4(req.params.clientId));
});

metricRoutes.get('/:clientId/gsc', (req, res) => {
  res.json(metricService.listGsc(req.params.clientId));
});

metricRoutes.get('/:clientId/clarity', (req, res) => {
  res.json(metricService.listClarity(req.params.clientId));
});
