const Task = require('../models/Task');
const User = require('../models/User');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private (Faculty)
exports.createTask = async (req, res) => {
  try {
    const { title, description, timetableId, dueDate } = req.body;
    
    const task = new Task({
      title,
      description,
      faculty: req.user.id,
      timetable: timetableId,
      dueDate
    });
    
    await task.save();
    
    // Emit real-time update via WebSocket
    req.io.emit('new-task', task);
    
    res.status(201).json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get tasks for a student or faculty
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    let tasks;
    
    if (req.user.role === 'student') {
      tasks = await Task.find({ 'submissions.student': { $ne: req.user.id } })
        .populate('timetable', 'day period course classroom')
        .populate('faculty', 'name');
    } else if (req.user.role === 'faculty') {
      tasks = await Task.find({ faculty: req.user.id })
        .populate('timetable', 'day period course classroom')
        .populate('submissions.student', 'name studentId');
    }
    
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Submit a task
// @route   POST /api/tasks/:id/submit
// @access  Private (Student)
exports.submitTask = async (req, res) => {
  try {
    const { file } = req.body;
    
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }
    
    // Check if already submitted
    const existingSubmission = task.submissions.find(
      sub => sub.student.toString() === req.user.id
    );
    
    if (existingSubmission) {
      existingSubmission.submittedAt = Date.now();
      existingSubmission.file = file;
      existingSubmission.status = 'submitted';
    } else {
      task.submissions.push({
        student: req.user.id,
        submittedAt: Date.now(),
        file,
        status: 'submitted'
      });
    }
    
    await task.save();
    
    // Award points for submission
    const student = await User.findById(req.user.id);
    student.points += task.points;
    await student.save();
    
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};