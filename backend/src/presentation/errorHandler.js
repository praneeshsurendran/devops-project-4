import { ZodError } from 'zod';

export function errorHandler(error, _req, res, _next) {
  if (error instanceof ZodError) {
    return res.status(400).json({ error: 'Invalid request.', details: error.issues });
  }
  const status = error.status ?? 500;
  return res.status(status).json({ error: status === 500 ? 'Internal server error.' : error.message });
}
