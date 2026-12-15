const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === 'Completed';

  return (
    <article className={`card task ${task.priority.toLowerCase()} ${done ? 'done' : ''}`}>
      <div className="badges">
        <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
        <span className="badge">{task.status}</span>
      </div>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <small>{task.due_date ? `Due ${formatDate(task.due_date)}` : 'No due date'}</small>
      <div className="actions">
        <button onClick={() => onToggle(task)}>{done ? 'Mark pending' : 'Mark completed'}</button>
        <button onClick={() => onEdit(task)}>Edit</button>
        <button className="danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
