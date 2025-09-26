const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

// @route   POST api/tasks
// @desc    Create a new task
// @access  Private (Faculty)
router.post('/', protect, taskController.createTask);

// @route   GET api/tasks
// @desc    Get tasks for a student or faculty
// @access  Private
router.get('/', protect, taskController.getTasks);

// @route   POST api/tasks/:id/submit
// @desc    Submit a task
// @access  Private (Student)
router.post('/:id/submit', protect, taskController.submitTask);

module.exports = router;