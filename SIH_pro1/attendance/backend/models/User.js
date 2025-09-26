const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'faculty', 'admin'],
    required: true
  },
  studentId: {
    type: String,
    unique: true,
    sparse: true
  },
  facultyId: {
    type: String,
    unique: true,
    sparse: true
  },
  department: String,
  faceData: {
    embeddings: [Number],
    image: String
  },
  points: {
    type: Number,
    default: 0
  },
  achievements: [String]
});

module.exports = mongoose.model('User', UserSchema);