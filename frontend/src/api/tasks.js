const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? 'Something went wrong. Please try again.');
  }
  if (response.status === 204) return null;
  return response.json();
}

export const tasksApi = {
  list: async () => (await request('/tasks')).data,
  create: async (task) => (await request('/tasks', { method: 'POST', body: JSON.stringify(task) })).data,
  update: async (id, changes) => (await request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(changes) })).data,
  remove: (id) => request(`/tasks/${id}`, { method: 'DELETE' })
};
