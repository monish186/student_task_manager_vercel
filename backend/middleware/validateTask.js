const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'Completed'];

// True only for real calendar dates written as YYYY-MM-DD
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) && value >= '1000-01-01';
}

function validateId(req, res, next) {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }
  next();
}

function validateTask(req, res, next) {
  const body = req.body || {};
  const { title, description, priority = 'Medium', status = 'Pending', due_date } = body;
  const errors = [];

  if (typeof title !== 'string' || !title.trim()) errors.push('Title is required');
  else if (title.trim().length > 100) errors.push('Title must be 100 characters or less');

  if (description != null && typeof description !== 'string') errors.push('Description must be text');
  else if (description && description.length > 1000) errors.push('Description must be 1000 characters or less');

  if (!PRIORITIES.includes(priority)) errors.push('Priority must be Low, Medium or High');
  if (!STATUSES.includes(status)) errors.push('Status must be Pending or Completed');
  if (due_date && !isValidDate(due_date)) errors.push('Due date must be a valid date (YYYY-MM-DD)');

  if (errors.length) return res.status(400).json({ errors });

  // Pass only clean values to the controller
  req.task = {
    title: title.trim(),
    description: description?.trim() || null,
    priority,
    status,
    due_date: due_date || null,
  };
  next();
}

module.exports = { validateId, validateTask };
