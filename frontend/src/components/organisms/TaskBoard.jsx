import { TaskCard } from '../molecules/TaskCard.jsx';

const columns = [
  { id: 'TODO', title: 'To do' },
  { id: 'IN_PROGRESS', title: 'In progress' },
  { id: 'DONE', title: 'Done' }
];

export function TaskBoard({ tasks, onStatusChange, onDelete }) {
  return <div className="board">
    {columns.map((column) => {
      const items = tasks.filter((task) => task.status === column.id);
      return <section className="board-column" key={column.id} aria-label={`${column.title} tasks`}>
        <div className="board-column__heading"><h2>{column.title}</h2><span>{items.length}</span></div>
        <div className="board-column__cards">{items.length ? items.map((task) => <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />) : <p className="empty-column">Nothing here yet</p>}</div>
      </section>;
    })}
  </div>;
}
