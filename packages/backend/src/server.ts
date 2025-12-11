import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { env } from './config/env';
import { authRoutes } from './routes/authRoutes';
import { clientRoutes } from './routes/clientRoutes';
import { metricRoutes } from './routes/metricRoutes';
import { alertRoutes } from './routes/alertRoutes';

// Express is chosen over NestJS for the MVP to keep the scaffold small while still allowing
// a layered architecture (controllers/services/repositories) that can evolve into Nest
// modules later.
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/metrics', metricRoutes);
app.use('/api/alerts', alertRoutes);

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Analytics backend listening on ${env.port}`);
});
