const express = require('express');
const router = express.Router();

const {
  signUp,
  verifyOtp,
  login,
  changePassword,
  sendOtp
} = require('../controllers/authController');

const { protect } = require('../middlewares/authMiddleware');

// Public routes
router.post('/signup', signUp);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.post('/send-otp', sendOtp);

// Protected routes
router.put('/change-password', protect, changePassword);

module.exports = router;