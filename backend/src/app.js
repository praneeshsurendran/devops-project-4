import cors from 'cors';
import express from 'express';
import { TaskService } from './application/taskService.js';
import { prisma } from './infrastructure/prisma.js';
import { PrismaTaskRepository } from './infrastructure/prismaTaskRepository.js';
import { errorHandler } from './presentation/errorHandler.js';
import { TaskController } from './presentation/taskController.js';

export function createApp({ database = prisma } = {}) {
  const app = express();
  const repository = new PrismaTaskRepository(database);
  const controller = new TaskController(new TaskService(repository));
  app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173' }));
  app.use(express.json());
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/api/tasks', controller.list);
  app.post('/api/tasks', controller.create);
  app.patch('/api/tasks/:id', controller.update);
  app.delete('/api/tasks/:id', controller.remove);
  app.use(errorHandler);
  return app;
}
