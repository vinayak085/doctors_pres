const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getAllDoctors, getDoctorById } = require('../controllers/doctorController');

// Get all doctors (for patient Selection grid)
router.get('/', protect, getAllDoctors);

// Get specific doctor profile detail
router.get('/:id', protect, getDoctorById);

module.exports = router;
