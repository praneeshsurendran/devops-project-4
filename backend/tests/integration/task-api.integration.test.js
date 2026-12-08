import dotenv from 'dotenv';
dotenv.config({ path: new URL('../../../.env', import.meta.url) });
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { prisma } from '../../src/infrastructure/prisma.js';

const app = createApp();

describe('Task API integration (PostgreSQL + Prisma)', () => {
  beforeAll(async () => {
    if (!process.env.TEST_DATABASE_URL) throw new Error('Set TEST_DATABASE_URL to a dedicated test database.');
    await prisma.$connect();
  });
  beforeEach(async () => { await prisma.task.deleteMany(); });
  afterAll(async () => { await prisma.task.deleteMany(); await prisma.$disconnect(); });

  it('creates, lists, updates, and deletes a task', async () => {
    const created = await request(app).post('/api/tasks').send({ title: '  Plan sprint  ', description: 'First pass' }).expect(201);
    expect(created.body.data).toMatchObject({ title: 'Plan sprint', description: 'First pass', status: 'TODO' });

    const listing = await request(app).get('/api/tasks').expect(200);
    expect(listing.body.data).toHaveLength(1);
    const id = created.body.data.id;

    const updated = await request(app).patch(`/api/tasks/${id}`).send({ status: 'IN_PROGRESS' }).expect(200);
    expect(updated.body.data.status).toBe('IN_PROGRESS');
    await request(app).delete(`/api/tasks/${id}`).expect(204);
    await request(app).get('/api/tasks').expect(200).expect(({ body }) => expect(body.data).toHaveLength(0));
  });

  it('rejects invalid task input and reports missing tasks', async () => {
    await request(app).post('/api/tasks').send({ title: '' }).expect(400);
    await request(app).patch('/api/tasks/missing').send({ status: 'DONE' }).expect(404);
  });
});
