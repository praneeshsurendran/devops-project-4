const labels = { TODO: 'To do', IN_PROGRESS: 'In progress', DONE: 'Done' };

export function StatusBadge({ status }) {
  return <span className={`status status--${status.toLowerCase()}`}>{labels[status] ?? status}</span>;
}
