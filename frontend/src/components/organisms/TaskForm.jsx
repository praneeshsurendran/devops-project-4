import { useState } from 'react';
import { Button } from '../atoms/Button.jsx';

export function TaskForm({ onCreate, busy }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    await onCreate({ title: title.trim(), description: description.trim() });
    setTitle(''); setDescription('');
  }
  return <form className="task-form" onSubmit={submit}>
    <label htmlFor="task-title">Task title</label>
    <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} placeholder="e.g. Review deployment plan" required />
    <label htmlFor="task-description">Description <span>(optional)</span></label>
    <textarea id="task-description" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1000} rows="3" placeholder="Add a few details" />
    <Button type="submit" disabled={busy || !title.trim()}>Add task <span aria-hidden="true">＋</span></Button>
  </form>;
}
