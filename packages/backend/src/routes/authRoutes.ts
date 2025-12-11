import { Router } from 'express';
import { authService } from '../services/authService';

export const authRoutes = Router();

authRoutes.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const tokens = await authService.login(email, password);
    res.json(tokens);
  } catch (error) {
    res.status(401).json({ message: (error as Error).message });
  }
});

authRoutes.post('/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const tokens = await authService.register(email, password);
    res.json(tokens);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});
