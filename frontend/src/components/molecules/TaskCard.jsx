import { Button } from '../atoms/Button.jsx';
import { StatusBadge } from '../atoms/StatusBadge.jsx';

export function TaskCard({ task, onStatusChange, onDelete }) {
  const next = task.status === 'TODO' ? 'IN_PROGRESS' : task.status === 'IN_PROGRESS' ? 'DONE' : 'TODO';
  return (
    <article className="task-card" aria-label={`Task: ${task.title}`}>
      <div className="task-card__top"><StatusBadge status={task.status} /><Button variant="quiet" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>×</Button></div>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <Button variant="outline" onClick={() => onStatusChange(task.id, next)}>{task.status === 'DONE' ? 'Reopen task' : 'Move forward'}</Button>
    </article>
  );
}
