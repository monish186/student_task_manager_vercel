const pool = require('../config/db');

async function findTask(id) {
  const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
  return rows[0];
}

const notFound = (res) => res.status(404).json({ error: 'Task not found' });

exports.getTasks = async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM tasks ORDER BY created_at DESC, id DESC');
  res.json(rows);
};

exports.getTask = async (req, res) => {
  const task = await findTask(req.params.id);
  if (!task) return notFound(res);
  res.json(task);
};

exports.createTask = async (req, res) => {
  const { title, description, priority, status, due_date } = req.task;
  const [result] = await pool.execute(
    'INSERT INTO tasks (title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?)',
    [title, description, priority, status, due_date]
  );
  res.status(201).json(await findTask(result.insertId));
};

// PUT replaces the whole task, so send every field
exports.updateTask = async (req, res) => {
  const { title, description, priority, status, due_date } = req.task;
  const [result] = await pool.execute(
    'UPDATE tasks SET title = ?, description = ?, priority = ?, status = ?, due_date = ? WHERE id = ?',
    [title, description, priority, status, due_date, req.params.id]
  );
  if (result.affectedRows === 0) return notFound(res);
  res.json(await findTask(req.params.id));
};

exports.deleteTask = async (req, res) => {
  const [result] = await pool.execute('DELETE FROM tasks WHERE id = ?', [req.params.id]);
  if (result.affectedRows === 0) return notFound(res);
  res.json({ message: 'Task deleted successfully' });
};
