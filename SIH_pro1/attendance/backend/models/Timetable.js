const mongoose = require('mongoose');

const TimetableSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true
  },
  period: {
    type: Number,
    required: true,
    min: 1,
    max: 7
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: trueconst mongoose = require('mongoose');

const TimetableSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true
  },
  period: {
    type: Number,
    required: true,
    min: 1,
    max: 7
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  classroom: {
    type: String,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  isBreak: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Timetable', TimetableSchema);
  },
  classroom: {
    type: String,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  isBreak: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Timetable', TimetableSchema);