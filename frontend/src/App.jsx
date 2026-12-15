import { useEffect, useState } from 'react';
import { createTask, deleteTask, errorMessage, getTasks, updateTask } from './api';
import Stats from './components/Stats.jsx';
import TaskForm from './components/TaskForm.jsx';
import Filters from './components/Filters.jsx';
import TaskCard from './components/TaskCard.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // Returns true on success so the form knows whether to clear itself
  async function saveTask(data) {
    try {
      setError('');
      if (editing) {
        const updated = await updateTask(editing.id, data);
        setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
        setEditing(null);
      } else {
        const created = await createTask(data);
        setTasks((list) => [created, ...list]);
      }
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    }
  }

  async function toggleStatus(task) {
    try {
      setError('');
      const status = task.status === 'Completed' ? 'Pending' : 'Completed';
      const updated = await updateTask(task.id, { ...task, status });
      setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
      if (editing?.id === updated.id) setEditing(updated);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function removeTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      setError('');
      await deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
      if (editing?.id === task.id) setEditing(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  const visible = tasks.filter(
    (t) =>
      (filters.status === 'All' || t.status === filters.status) &&
      (filters.priority === 'All' || t.priority === filters.priority)
  );

  return (
    <main className="container">
      <header>
        <h1>Student Task Manager</h1>
        <p>Plan your study work and keep track of deadlines.</p>
      </header>

      <Stats tasks={tasks} />
      {error && <p className="error" role="alert">{error}</p>}

      <div className="layout">
        <TaskForm
          key={editing ? `${editing.id}-${editing.status}` : 'new'}
          task={editing}
          onSave={saveTask}
          onCancel={() => setEditing(null)}
        />

        <section>
          <Filters filters={filters} onChange={setFilters} />
          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : visible.length === 0 ? (
            <p className="empty">{tasks.length ? 'No tasks match these filters.' : 'No tasks to show yet.'}</p>
          ) : (
            <div className="grid">
              {visible.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleStatus}
                  onEdit={setEditing}
                  onDelete={removeTask}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
