import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

export const getTasks = () => api.get('/tasks').then((res) => res.data);
export const createTask = (task) => api.post('/tasks', task).then((res) => res.data);
export const updateTask = (id, task) => api.put(`/tasks/${id}`, task).then((res) => res.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// Turns any API error into a readable message
export const errorMessage = (err) =>
  err.response?.data?.errors?.join(', ') ||
  err.response?.data?.error ||
  'Cannot reach the server. Check that the backend is running.';
