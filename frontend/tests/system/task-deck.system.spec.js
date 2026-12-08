import { test, expect } from '@playwright/test';

test('a user can create and progress a task from the browser', async ({ page }) => {
  const title = `Browser task ${Date.now()}`;
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Your task deck' })).toBeVisible();
  await page.getByLabel('Task title').fill(title);
  await page.getByRole('button', { name: /add task/i }).click();
  const task = page.getByRole('article', { name: `Task: ${title}` });
  await expect(task).toBeVisible();
  await task.getByRole('button', { name: 'Move forward' }).click();
  await expect(page.getByLabel('In progress tasks')).toContainText(title);
  await task.getByRole('button', { name: `Delete ${title}` }).click();
  await expect(page.getByText(title)).toHaveCount(0);
});
