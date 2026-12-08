import { TASK_STATUSES } from '../domain/task.js';

export class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  listTasks() {
    return this.taskRepository.findAll();
  }

  async createTask(input) {
    const title = input.title.trim();
    if (!title) {
      const error = new Error('Title is required.');
      error.status = 400;
      throw error;
    }
    return this.taskRepository.create({
      title,
      description: input.description?.trim() ?? '',
      status: input.status ?? 'TODO'
    });
  }

  async updateTask(id, input) {
    const current = await this.taskRepository.findById(id);
    if (!current) {
      const error = new Error('Task not found.');
      error.status = 404;
      throw error;
    }
    if (input.status && !TASK_STATUSES.includes(input.status)) {
      const error = new Error('Invalid task status.');
      error.status = 400;
      throw error;
    }
    if (input.title !== undefined && !input.title.trim()) {
      const error = new Error('Title is required.');
      error.status = 400;
      throw error;
    }
    return this.taskRepository.update(id, {
      ...(input.title !== undefined && { title: input.title.trim() }),
      ...(input.description !== undefined && { description: input.description.trim() }),
      ...(input.status !== undefined && { status: input.status })
    });
  }

  async deleteTask(id) {
    const current = await this.taskRepository.findById(id);
    if (!current) {
      const error = new Error('Task not found.');
      error.status = 404;
      throw error;
    }
    await this.taskRepository.delete(id);
  }
}
