import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { env } from '../config/env';
import { store } from '../repositories/inMemoryStore';
import { User } from '../models/entities';

export interface AuthTokens {
  token: string;
}

export const authService = {
  register: async (email: string, password: string): Promise<AuthTokens> => {
    const existing = store.users.find((u) => u.email === email);
    if (existing) {
      throw new Error('User already exists');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: uuid(),
      email,
      passwordHash,
      clientIds: [],
      createdAt: new Date(),
    };
    store.users.push(user);
    return authService.issueToken(user);
  },
  login: async (email: string, password: string): Promise<AuthTokens> => {
    const user = store.users.find((u) => u.email === email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw new Error('Invalid credentials');
    }
    return authService.issueToken(user);
  },
  issueToken: (user: User): AuthTokens => {
    const payload = { userId: user.id, clientIds: user.clientIds };
    const token = jwt.sign(payload, env.jwtSecret, { expiresIn: '12h' });
    return { token };
  },
};
