const Timetable = require('../models/Timetable');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get student timetable
// @route   GET /api/timetable/student
// @access  Private
exports.getStudentTimetable = async (req, res) => {
  try {
    // Get student's courses
    const student = await User.findById(req.user.id);
    const courses = student.courses || [];
    
    // Get timetable for those courses
    const timetable = await Timetable.find({ 
      course: { $in: courses }
    })
    .populate('course', 'name code')
    .populate('faculty', 'name')
    .sort({ day: 1, period: 1 });
    
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get faculty timetable
// @route   GET /api/timetable/faculty
// @access  Private
exports.getFacultyTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.find({ 
      faculty: req.user.id 
    })
    .populate('course', 'name code')
    .sort({ day: 1, period: 1 });
    
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create timetable entry
// @route   POST /api/timetable
// @access  Private (Admin)
exports.createTimetable = async (req, res) => {
  const { day, period, course, faculty, classroom, startTime, endTime, isBreak } = req.body;
  
  try {
    const newTimetable = new Timetable({
      day,
      period,
      course,
      faculty,
      classroom,
      startTime,
      endTime,
      isBreak: isBreak || false
    });
    
    const timetable = await newTimetable.save();
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};