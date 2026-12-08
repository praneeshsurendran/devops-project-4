import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TaskDeckPage } from '../../src/pages/TaskDeckPage.jsx';

describe('Task deck UI integration', () => {
  it('creates a task, moves it across the board, and removes it', async () => {
    const user = userEvent.setup();
    let records = [];
    const api = {
      list: vi.fn(async () => records),
      create: vi.fn(async (data) => { records = [{ ...data, id: 'task-1', status: 'TODO' }, ...records]; }),
      update: vi.fn(async (id, changes) => { records = records.map((task) => task.id === id ? { ...task, ...changes } : task); }),
      remove: vi.fn(async (id) => { records = records.filter((task) => task.id !== id); })
    };
    render(<TaskDeckPage api={api} />);
    await screen.findAllByText('Nothing here yet');
    await user.type(screen.getByLabelText('Task title'), 'Prepare release notes');
    await user.click(screen.getByRole('button', { name: /add task/i }));
    expect(await screen.findByText('Prepare release notes')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Move forward' }));
    await waitFor(() => expect(screen.getByLabelText('In progress tasks')).toHaveTextContent('Prepare release notes'));
    await user.click(screen.getByRole('button', { name: 'Delete Prepare release notes' }));
    await waitFor(() => expect(screen.queryByText('Prepare release notes')).not.toBeInTheDocument());
  });
});
