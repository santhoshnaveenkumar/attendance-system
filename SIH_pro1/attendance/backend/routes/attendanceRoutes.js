const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');

// @route   POST api/attendance/mark
// @desc    Mark attendance using face recognition
// @access  Private (System)
router.post('/mark', attendanceController.markAttendance);

// @route   GET api/attendance
// @desc    Get attendance records
// @access  Private
router.get('/', protect, attendanceController.getAttendance);

module.exports = router;