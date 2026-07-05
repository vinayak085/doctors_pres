const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'supersecretkey123', {
    expiresIn: '30d'
  });
};

// @desc    Register a new Doctor
// @route   POST /api/auth/doctor/signup
// @access  Public
exports.doctorSignup = async (req, res) => {
  try {
    const { name, email, phone, specialty, experience, password } = req.body;

    // Check if doctor email or phone exists
    const emailExists = await Doctor.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already registered as a doctor' });
    }

    const phoneExists = await Doctor.findOne({ phone });
    if (phoneExists) {
      return res.status(400).json({ message: 'Phone number already registered as a doctor' });
    }

    // Also verify no clash with patients
    const emailPatientExists = await Patient.findOne({ email });
    if (emailPatientExists) {
      return res.status(400).json({ message: 'Email already registered as a patient' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Profile Pic path
    let profilePic = '';
    if (req.file) {
      profilePic = `/uploads/${req.file.filename}`;
    }

    const doctor = await Doctor.create({
      name,
      email,
      phone,
      specialty,
      experience: parseFloat(experience),
      profilePic,
      password: hashedPassword
    });

    if (doctor) {
      res.status(201).json({
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        specialty: doctor.specialty,
        experience: doctor.experience,
        profilePic: doctor.profilePic,
        role: 'doctor',
        token: generateToken(doctor._id, 'doctor')
      });
    } else {
      res.status(400).json({ message: 'Invalid doctor data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth Doctor & get token
// @route   POST /api/auth/doctor/signin
// @access  Public
exports.doctorSignin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const doctor = await Doctor.findOne({ email });
    if (doctor && (await bcrypt.compare(password, doctor.password))) {
      res.json({
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        specialty: doctor.specialty,
        experience: doctor.experience,
        profilePic: doctor.profilePic,
        role: 'doctor',
        token: generateToken(doctor._id, 'doctor')
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new Patient
// @route   POST /api/auth/patient/signup
// @access  Public
exports.patientSignup = async (req, res) => {
  try {
    const { name, email, phone, age, historySurgery, historyIllness, password } = req.body;

    // Check if patient email or phone exists
    const emailExists = await Patient.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already registered as a patient' });
    }

    const phoneExists = await Patient.findOne({ phone });
    if (phoneExists) {
      return res.status(400).json({ message: 'Phone number already registered as a patient' });
    }

    // Check clash with doctors
    const emailDoctorExists = await Doctor.findOne({ email });
    if (emailDoctorExists) {
      return res.status(400).json({ message: 'Email already registered as a doctor' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Profile Pic path
    let profilePic = '';
    if (req.file) {
      profilePic = `/uploads/${req.file.filename}`;
    }

    // Illness history is input as a comma separated string: e.g. "Flu, Asthama"
    // Parse into an array of trimmed strings
    const historyIllnessArray = historyIllness
      ? historyIllness.split(',').map((item) => item.trim()).filter((item) => item !== '')
      : [];

    const patient = await Patient.create({
      name,
      email,
      phone,
      age: parseInt(age),
      profilePic,
      historySurgery: historySurgery || '',
      historyIllness: historyIllnessArray,
      password: hashedPassword
    });

    if (patient) {
      res.status(201).json({
        _id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        age: patient.age,
        profilePic: patient.profilePic,
        historySurgery: patient.historySurgery,
        historyIllness: patient.historyIllness,
        role: 'patient',
        token: generateToken(patient._id, 'patient')
      });
    } else {
      res.status(400).json({ message: 'Invalid patient data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth Patient & get token
// @route   POST /api/auth/patient/signin
// @access  Public
exports.patientSignin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const patient = await Patient.findOne({ email });
    if (patient && (await bcrypt.compare(password, patient.password))) {
      res.json({
        _id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        age: patient.age,
        profilePic: patient.profilePic,
        historySurgery: patient.historySurgery,
        historyIllness: patient.historyIllness,
        role: 'patient',
        token: generateToken(patient._id, 'patient')
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile (Doctor or Patient)
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findById(req.user.id).select('-password');
      if (doctor) {
        return res.json({ ...doctor.toObject(), role: 'doctor' });
      }
    } else if (req.user.role === 'patient') {
      const patient = await Patient.findById(req.user.id).select('-password');
      if (patient) {
        return res.json({ ...patient.toObject(), role: 'patient' });
      }
    }
    return res.status(404).json({ message: 'User not found' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
