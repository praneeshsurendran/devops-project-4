import { z } from 'zod';

const createTaskSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(1000).optional().default(''),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional()
});
const updateTaskSchema = createTaskSchema.partial();

export class TaskController {
  constructor(taskService) {
    this.taskService = taskService;
  }

  list = async (_req, res, next) => {
    try { res.json({ data: await this.taskService.listTasks() }); }
    catch (error) { next(error); }
  };

  create = async (req, res, next) => {
    try {
      const input = createTaskSchema.parse(req.body);
      res.status(201).json({ data: await this.taskService.createTask(input) });
    } catch (error) { next(error); }
  };

  update = async (req, res, next) => {
    try {
      const input = updateTaskSchema.parse(req.body);
      res.json({ data: await this.taskService.updateTask(req.params.id, input) });
    } catch (error) { next(error); }
  };

  remove = async (req, res, next) => {
    try {
      await this.taskService.deleteTask(req.params.id);
      res.status(204).end();
    } catch (error) { next(error); }
  };
}
