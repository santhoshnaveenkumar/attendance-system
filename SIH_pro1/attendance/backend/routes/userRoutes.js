const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// @route   GET api/users/me
// @desc    Get current user
// @access  Private
router.get('/me', protect, userController.getCurrentUser);

// @route   PUT api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, userController.updateProfile);

// @route   POST api/users/register-face
// @desc    Register face for user
// @access  Private
router.post('/register-face', protect, userController.registerFace);

// @route   GET api/users/leaderboard
// @desc    Get leaderboard
// @access  Private
router.get('/leaderboard', protect, userController.getLeaderboard);

module.exports = router;