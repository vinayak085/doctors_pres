const Consultation = require('../models/Consultation');

// @desc    Submit a new consultation
// @route   POST /api/consultations
// @access  Private (Patient only)
exports.createConsultation = async (req, res) => {
  try {
    const {
      doctorId,
      illnessHistory,
      recentSurgery,
      familyDiabetes,
      familyAllergies,
      familyOthers,
      transactionId
    } = req.body;

    const patientId = req.user.id;

    if (!doctorId || !illnessHistory || !recentSurgery || !familyDiabetes || !transactionId) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const consultation = await Consultation.create({
      patientId,
      doctorId,
      illnessHistory,
      recentSurgery,
      familyDiabetes,
      familyAllergies: familyAllergies || '',
      familyOthers: familyOthers || '',
      transactionId
    });

    res.status(201).json(consultation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all consultations for logged-in doctor
// @route   GET /api/consultations/doctor
// @access  Private (Doctor only)
exports.getDoctorConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ doctorId: req.user.id })
      .populate('patientId', 'name age email phone profilePic historySurgery historyIllness')
      .sort({ createdAt: -1 });

    res.json(consultations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all consultations for logged-in patient
// @route   GET /api/consultations/patient
// @access  Private (Patient only)
exports.getPatientConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ patientId: req.user.id })
      .populate('doctorId', 'name specialty email phone profilePic experience')
      .sort({ createdAt: -1 });

    res.json(consultations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
