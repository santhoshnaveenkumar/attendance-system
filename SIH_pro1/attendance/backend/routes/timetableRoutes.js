const express = require('express');
const router = express.Router();
const timetableController = require('../controllers/timetableController');
const { protect } = require('../middleware/auth');

// @route   GET api/timetable/student
// @desc    Get student timetable
// @access  Private
router.get('/student', protect, timetableController.getStudentTimetable);

// @route   GET api/timetable/faculty
// @desc    Get faculty timetable
// @access  Private
router.get('/faculty', protect, timetableController.getFacultyTimetable);

// @route   POST api/timetable
// @desc    Create timetable entry
// @access  Private (Admin)
router.post('/', protect, timetableController.createTimetable);

module.exports = router;