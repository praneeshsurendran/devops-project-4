import { describe, expect, it, vi } from 'vitest';
import { TaskService } from '../../src/application/taskService.js';

function makeRepository(overrides = {}) {
  return {
    findAll: vi.fn(async () => []),
    findById: vi.fn(async () => null),
    create: vi.fn(async (data) => ({ id: 'task-1', ...data })),
    update: vi.fn(async (id, data) => ({ id, title: 'Existing task', description: '', status: 'TODO', ...data })),
    delete: vi.fn(async () => undefined),
    ...overrides
  };
}

describe('TaskService', () => {
  it('lists tasks through the repository', async () => {
    const tasks = [{ id: 'task-1', title: 'Review release' }];
    const repository = makeRepository({ findAll: vi.fn(async () => tasks) });
    const service = new TaskService(repository);

    await expect(service.listTasks()).resolves.toEqual(tasks);
    expect(repository.findAll).toHaveBeenCalledOnce();
  });

  it('trims task fields and supplies defaults when creating', async () => {
    const repository = makeRepository();
    const service = new TaskService(repository);

    await service.createTask({ title: '  Review release  ', description: '  Before Friday  ' });

    expect(repository.create).toHaveBeenCalledWith({
      title: 'Review release', description: 'Before Friday', status: 'TODO'
    });
  });

  it('rejects a blank title without writing to the repository', async () => {
    const repository = makeRepository();
    const service = new TaskService(repository);

    await expect(service.createTask({ title: '   ' })).rejects.toMatchObject({ status: 400, message: 'Title is required.' });
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('updates only supplied fields after confirming the task exists', async () => {
    const repository = makeRepository({ findById: vi.fn(async () => ({ id: 'task-1' })) });
    const service = new TaskService(repository);

    await service.updateTask('task-1', { title: '  New title ', status: 'DONE' });

    expect(repository.update).toHaveBeenCalledWith('task-1', { title: 'New title', status: 'DONE' });
  });

  it('rejects updates to a missing task and does not delete it', async () => {
    const repository = makeRepository();
    const service = new TaskService(repository);

    await expect(service.updateTask('missing', { status: 'DONE' })).rejects.toMatchObject({ status: 404 });
    await expect(service.deleteTask('missing')).rejects.toMatchObject({ status: 404 });
    expect(repository.update).not.toHaveBeenCalled();
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it('rejects an invalid status before updating', async () => {
    const repository = makeRepository({ findById: vi.fn(async () => ({ id: 'task-1' })) });
    const service = new TaskService(repository);

    await expect(service.updateTask('task-1', { status: 'BLOCKED' })).rejects.toMatchObject({ status: 400 });
    expect(repository.update).not.toHaveBeenCalled();
  });
});
