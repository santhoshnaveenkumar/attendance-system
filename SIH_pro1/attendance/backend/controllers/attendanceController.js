const Attendance = require('../models/Attendance');
const Timetable = require('../models/Timetable');
const User = require('../models/User');
const faceRecognition = require('../services/faceRecognition');

// @desc    Mark attendance using face recognition
// @route   POST /api/attendance/mark
// @access  Private (System)
exports.markAttendance = async (req, res) => {
  try {
    const { classroom, period, image } = req.body;
    
    // Find timetable entry
    const timetable = await Timetable.findOne({ classroom, period });
    if (!timetable) {
      return res.status(404).json({ msg: 'Timetable not found' });
    }
    
    // Process face recognition
    const recognizedStudents = await faceRecognition.recognizeFaces(image);
    
    // Get all students enrolled in the course
    const allStudents = await User.find({ role: 'student' });
    
    // Mark attendance
    const attendanceRecords = [];
    const date = new Date();
    
    for (const student of allStudents) {
      const isPresent = recognizedStudents.some(id => id === student._id.toString());
      
      const attendance = new Attendance({
        student: student._id,
        timetable: timetable._id,
        date,
        status: isPresent ? 'present' : 'absent',
        markedBy: 'face'
      });
      
      await attendance.save();
      attendanceRecords.push(attendance);
      
      // Update student points for attendance
      if (isPresent) {
        student.points += 5;
        await student.save();
      }
    }
    
    // Emit real-time update via WebSocket
    req.io.emit('attendance-updated', { timetableId: timetable._id, records: attendanceRecords });
    
    res.json({ success: true, count: attendanceRecords.length });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get attendance records
// @route   GET /api/attendance
// @access  Private
exports.getAttendance = async (req, res) => {
  try {
    const { studentId, timetableId, date } = req.query;
    
    const query = {};
    if (studentId) query.student = studentId;
    if (timetableId) query.timetable = timetableId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }
    
    const attendance = await Attendance.find(query)
      .populate('student', 'name studentId')
      .populate('timetable', 'day period course classroom');
    
    res.json(attendance);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};