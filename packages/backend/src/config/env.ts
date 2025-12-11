export const env = {
  port: parseInt(process.env.PORT || '4000', 10),
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  // When moving to a real database we will read connection params from env as well.
};
