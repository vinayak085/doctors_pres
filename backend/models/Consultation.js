const mongoose = require('mongoose');

const ConsultationSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  illnessHistory: {
    type: String,
    required: true
  },
  recentSurgery: {
    type: String,
    required: true
  },
  familyDiabetes: {
    type: String,
    enum: ['Diabetics', 'Non-Diabetics'],
    required: true
  },
  familyAllergies: {
    type: String,
    default: ''
  },
  familyOthers: {
    type: String,
    default: ''
  },
  transactionId: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Consultation', ConsultationSchema);
