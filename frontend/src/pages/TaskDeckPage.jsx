import { useCallback, useEffect, useState } from 'react';
import { tasksApi } from '../api/tasks.js';
import { TaskBoard } from '../components/organisms/TaskBoard.jsx';
import { TaskForm } from '../components/organisms/TaskForm.jsx';
import { TaskDeckLayout } from '../components/templates/TaskDeckLayout.jsx';

export function TaskDeckPage({ api = tasksApi }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const refresh = useCallback(async () => {
    try { setError(''); setTasks(await api.list()); }
    catch (problem) { setError(problem.message); }
    finally { setLoading(false); }
  }, [api]);
  useEffect(() => { refresh(); }, [refresh]);

  async function mutate(action) {
    setBusy(true); setError('');
    try { await action(); await refresh(); }
    catch (problem) { setError(problem.message); }
    finally { setBusy(false); }
  }

  return <TaskDeckLayout><section className="intro"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Make room for<br /><span>what matters.</span></h1><p className="intro__copy">Keep your next steps in view and move them forward, one task at a time.</p></div><div className="intro__art" aria-hidden="true"><div className="art-card art-card--back">✦</div><div className="art-card art-card--front"><span>today</span><b>one thing<br />at a time</b><i>↗</i></div></div></section>
    <section className="workspace"><div className="workspace__form"><div className="section-title"><p className="eyebrow">START SMALL</p><h2>Add a task</h2></div><TaskForm busy={busy} onCreate={(data) => mutate(() => api.create(data))} /></div>
      <div className="workspace__board"><div className="section-title section-title--row"><div><p className="eyebrow">THE OVERVIEW</p><h2>Your task deck</h2></div><span className="total">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</span></div>
        {error && <p className="error" role="alert">{error}</p>}{loading ? <p className="loading">Loading your tasks…</p> : <TaskBoard tasks={tasks} onStatusChange={(id, status) => mutate(() => api.update(id, { status }))} onDelete={(id) => mutate(() => api.remove(id))} />}
      </div></section></TaskDeckLayout>;
}
