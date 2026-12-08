import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StatusBadge } from '../../src/components/atoms/StatusBadge.jsx';
import { TaskCard } from '../../src/components/molecules/TaskCard.jsx';
import { TaskForm } from '../../src/components/organisms/TaskForm.jsx';

describe('frontend components', () => {
  it('shows a readable task status badge', () => {
    render(<StatusBadge status="IN_PROGRESS" />);

    expect(screen.getByText('In progress')).toHaveClass('status--in_progress');
  });

  it('asks the parent to move a task to its next status', async () => {
    const user = userEvent.setup();
    const onStatusChange = vi.fn();
    render(<TaskCard task={{ id: 'task-4', title: 'Plan release', description: '', status: 'TODO' }} onStatusChange={onStatusChange} onDelete={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Move forward' }));

    expect(onStatusChange).toHaveBeenCalledWith('task-4', 'IN_PROGRESS');
  });

  it('submits trimmed form values and clears the fields', async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn(async () => undefined);
    render(<TaskForm onCreate={onCreate} busy={false} />);
    await user.type(screen.getByLabelText('Task title'), '  Send update  ');
    await user.type(screen.getByLabelText(/description/i), '  Share progress  ');
    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(onCreate).toHaveBeenCalledWith({ title: 'Send update', description: 'Share progress' });
    expect(screen.getByLabelText('Task title')).toHaveValue('');
    expect(screen.getByLabelText(/description/i)).toHaveValue('');
  });

  it('does not submit a blank title', async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn();
    render(<TaskForm onCreate={onCreate} busy={false} />);

    expect(screen.getByRole('button', { name: /add task/i })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /add task/i }));
    expect(onCreate).not.toHaveBeenCalled();
  });
});
