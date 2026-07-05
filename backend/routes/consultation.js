const express = require('express');
const router = express.Router();
const { protect, doctorOnly, patientOnly } = require('../middleware/auth');
const {
  createConsultation,
  getDoctorConsultations,
  getPatientConsultations
} = require('../controllers/consultationController');

// Submit consultation request - Patients only
router.post('/', protect, patientOnly, createConsultation);

// Get consultations submitted to the logged-in doctor
router.get('/doctor', protect, doctorOnly, getDoctorConsultations);

// Get consultations submitted by the logged-in patient
router.get('/patient', protect, patientOnly, getPatientConsultations);

module.exports = router;
