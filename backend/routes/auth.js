const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const {
  doctorSignup,
  doctorSignin,
  patientSignup,
  patientSignin,
  getMe
} = require('../controllers/authController');

// Doctor Auth Routes
router.post('/doctor/signup', upload.single('profilePic'), doctorSignup);
router.post('/doctor/signin', doctorSignin);

// Patient Auth Routes
router.post('/patient/signup', upload.single('profilePic'), patientSignup);
router.post('/patient/signin', patientSignin);

// Profile Fetching Route
router.get('/me', protect, getMe);

module.exports = router;
