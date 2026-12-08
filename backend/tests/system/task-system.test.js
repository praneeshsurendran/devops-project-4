import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

const port = 4317 + Math.floor(Math.random() * 200);
const baseUrl = `http://127.0.0.1:${port}`;
let server;

describe('Task API system test (standalone Node process)', () => {
  beforeAll(async () => {
    if (!process.env.TEST_DATABASE_URL) throw new Error('Set TEST_DATABASE_URL to a dedicated test database.');
    server = spawn(process.execPath, ['src/server.js'], {
      cwd: new URL('../..', import.meta.url),
      env: { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL, PORT: String(port) },
      stdio: 'ignore'
    });
    let ready = false;
    for (let attempt = 0; attempt < 60; attempt += 1) {
      if (server.exitCode !== null) throw new Error('API process exited before becoming ready.');
      try {
        const response = await fetch(`${baseUrl}/api/health`);
        if (response.ok) { ready = true; break; }
      } catch {}
      await delay(250);
    }
    if (!ready) throw new Error('API process did not become ready.');
  }, 20_000);
  afterAll(() => { server?.kill('SIGTERM'); });

  it('serves a complete task workflow over HTTP', async () => {
    const createdResponse = await fetch(`${baseUrl}/api/tasks`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: `System task ${Date.now()}` }) });
    expect(createdResponse.status).toBe(201);
    const { data: task } = await createdResponse.json();
    const movedResponse = await fetch(`${baseUrl}/api/tasks/${task.id}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'DONE' }) });
    expect((await movedResponse.json()).data.status).toBe('DONE');
    const deleteResponse = await fetch(`${baseUrl}/api/tasks/${task.id}`, { method: 'DELETE' });
    expect(deleteResponse.status).toBe(204);
  });
});
