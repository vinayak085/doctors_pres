const express = require('express');
const router = express.Router();
const { protect, doctorOnly } = require('../middleware/auth');
const {
  createPrescription,
  editPrescription,
  getPrescriptionByConsultation
} = require('../controllers/prescriptionController');

// Create prescription & generate PDF - Doctor only
router.post('/', protect, doctorOnly, createPrescription);

// Edit prescription & regenerate PDF - Doctor only
router.put('/:id', protect, doctorOnly, editPrescription);

// Retrieve prescription details (PDF link, care instructions, etc.) for a consultation - Patient/Doctor
router.get('/consultation/:consultationId', protect, getPrescriptionByConsultation);

module.exports = router;
