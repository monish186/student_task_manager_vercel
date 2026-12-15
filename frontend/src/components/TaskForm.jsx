import { useState } from 'react';

const EMPTY = { title: '', description: '', priority: 'Medium', status: 'Pending', due_date: '' };

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task ? { ...task, description: task.description || '', due_date: task.due_date || '' } : EMPTY
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(form);
    setSaving(false);
    if (saved && !task) setForm(EMPTY);
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{task ? 'Edit task' : 'Add task'}</h2>

      <label>
        Title
        <input name="title" value={form.title} onChange={change} maxLength={100} required />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={change} maxLength={1000} rows={3} />
      </label>

      <label>
        Priority
        <select name="priority" value={form.priority} onChange={change}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>

      <label>
        Status
        <select name="status" value={form.status} onChange={change}>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </label>

      <label>
        Due date
        <input type="date" name="due_date" value={form.due_date} onChange={change} />
      </label>

      <button className="primary" disabled={saving}>
        {saving ? 'Saving...' : task ? 'Save changes' : 'Add task'}
      </button>
      {task && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
