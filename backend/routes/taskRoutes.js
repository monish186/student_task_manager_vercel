const express = require('express');
const controller = require('../controllers/taskController');
const { validateId, validateTask } = require('../middleware/validateTask');

const router = express.Router();

// Express 5 sends errors from async handlers to the error handler automatically
router.get('/', controller.getTasks);
router.get('/:id', validateId, controller.getTask);
router.post('/', validateTask, controller.createTask);
router.put('/:id', validateId, validateTask, controller.updateTask);
router.delete('/:id', validateId, controller.deleteTask);

module.exports = router;
