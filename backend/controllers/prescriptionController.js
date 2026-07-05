const Prescription = require('../models/Prescription');
const Consultation = require('../models/Consultation');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Helper to generate PDF
const generatePDF = (prescription, doctor, patient, consultation, filePath) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const writeStream = fs.createWriteStream(filePath);

      doc.pipe(writeStream);

      // Main Theme Colors
      const primaryColor = '#0f766e'; // teal-700
      const textColor = '#374151'; // gray-700
      const lightGray = '#9ca3af'; // gray-400

      // Title & Header
      doc.fillColor(primaryColor).fontSize(26).text('E-Prescription Portal', { align: 'left' });
      doc.moveDown(0.2);
      doc.fillColor(textColor).fontSize(10).text('Generated via Online Prescription Platform', { align: 'left' });
      
      // Doctor Header (Right-Aligned)
      doc.y = 50;
      doc.fillColor(textColor).fontSize(14).text(`Dr. ${doctor.name}`, { align: 'right' });
      doc.fontSize(10).text(`Specialty: ${doctor.specialty}`, { align: 'right' });
      doc.text(`Phone: ${doctor.phone}`, { align: 'right' });
      doc.text(`Email: ${doctor.email}`, { align: 'right' });
      
      doc.moveDown(1.5);
      
      // Draw Divider Line
      doc.strokeColor('#e5e7eb').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(1);

      // Patient Info Section
      doc.fillColor(primaryColor).fontSize(13).text('PATIENT INFORMATION', { underline: true });
      doc.moveDown(0.3);
      doc.fillColor(textColor).fontSize(10);
      doc.text(`Name: ${patient.name}`);
      doc.text(`Age: ${patient.age} years`);
      doc.text(`Phone: ${patient.phone}`);
      doc.text(`Email: ${patient.email}`);
      doc.moveDown(1);

      // Consultation Medical History Info
      doc.fillColor(primaryColor).fontSize(13).text('PATIENT MEDICAL HISTORY SUMMARY', { underline: true });
      doc.moveDown(0.3);
      doc.fillColor(textColor).fontSize(10);
      doc.text(`Illness History: ${consultation.illnessHistory}`);
      doc.text(`Recent Surgery History: ${consultation.recentSurgery}`);
      doc.text(`Family Diabetes status: ${consultation.familyDiabetes}`);
      if (consultation.familyAllergies) {
        doc.text(`Known Allergies: ${consultation.familyAllergies}`);
      }
      if (consultation.familyOthers) {
        doc.text(`Other Notes: ${consultation.familyOthers}`);
      }
      doc.moveDown(1);

      // Draw Divider Line
      doc.strokeColor('#e5e7eb').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(1.5);

      // Rx Section
      doc.fillColor(primaryColor).fontSize(18).text('Rx (PRESCRIPTION)', { align: 'left' });
      doc.moveDown(0.8);

      // Care to be taken
      doc.fillColor(primaryColor).fontSize(12).text('Care to be taken:', { underline: true });
      doc.moveDown(0.2);
      doc.fillColor(textColor).fontSize(10).text(prescription.careToBeTaken);
      doc.moveDown(1.2);

      // Medicines
      doc.fillColor(primaryColor).fontSize(12).text('Medicines:', { underline: true });
      doc.moveDown(0.2);
      doc.fillColor(textColor).fontSize(10).text(prescription.medicines);
      doc.moveDown(3);

      // Footer
      doc.strokeColor('#e5e7eb').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(1);
      doc.fillColor(lightGray).fontSize(8).text('This is an electronically generated and certified medical document.', { align: 'center' });
      doc.text('Authorized by the registered practitioner listed above.', { align: 'center' });

      doc.end();

      writeStream.on('finish', () => {
        resolve();
      });

      writeStream.on('error', (err) => {
        reject(err);
      });
    } catch (err) {
      reject(err);
    }
  });
};

// @desc    Create prescription, generate PDF & save
// @route   POST /api/prescriptions
// @access  Private (Doctor only)
exports.createPrescription = async (req, res) => {
  try {
    const { consultationId, careToBeTaken, medicines } = req.body;
    const doctorId = req.user.id;

    if (!consultationId || !careToBeTaken) {
      return res.status(400).json({ message: 'Care to be taken is mandatory' });
    }

    // Check if consultation exists
    const consultation = await Consultation.findById(consultationId);
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    // Verify this doctor owns the consultation request
    if (consultation.doctorId.toString() !== doctorId) {
      return res.status(403).json({ message: 'Unauthorized to write prescription for this consultation' });
    }

    // Retrieve doctor and patient details
    const doctor = await Doctor.findById(doctorId);
    const patient = await Patient.findById(consultation.patientId);

    // Create prescription first to get its ID
    const prescription = new Prescription({
      consultationId,
      patientId: consultation.patientId,
      doctorId,
      careToBeTaken,
      medicines: medicines || 'None'
    });

    const pdfFilename = `prescription-${prescription._id}.pdf`;
    const pdfPath = path.join(__dirname, '../uploads/prescriptions', pdfFilename);
    const pdfUrl = `/uploads/prescriptions/${pdfFilename}`;

    // Generate the PDF
    await generatePDF(prescription, doctor, patient, consultation, pdfPath);

    // Save pdfUrl
    prescription.pdfUrl = pdfUrl;
    await prescription.save();

    // Mark consultation as completed
    consultation.status = 'Completed';
    await consultation.save();

    res.status(201).json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Edit existing prescription & regenerate PDF
// @route   PUT /api/prescriptions/:id
// @access  Private (Doctor only)
exports.editPrescription = async (req, res) => {
  try {
    const { careToBeTaken, medicines } = req.body;
    const doctorId = req.user.id;

    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    // Verify this doctor owns the prescription
    if (prescription.doctorId.toString() !== doctorId) {
      return res.status(403).json({ message: 'Unauthorized to edit this prescription' });
    }

    if (!careToBeTaken) {
      return res.status(400).json({ message: 'Care to be taken is mandatory' });
    }

    prescription.careToBeTaken = careToBeTaken;
    prescription.medicines = medicines || 'None';

    // Retrieve doctor, patient and consultation details
    const doctor = await Doctor.findById(doctorId);
    const patient = await Patient.findById(prescription.patientId);
    const consultation = await Consultation.findById(prescription.consultationId);

    const pdfFilename = `prescription-${prescription._id}.pdf`;
    const pdfPath = path.join(__dirname, '../uploads/prescriptions', pdfFilename);

    // Re-generate the PDF (will overwrite the previous one)
    await generatePDF(prescription, doctor, patient, consultation, pdfPath);

    await prescription.save();

    res.json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescription for a consultation
// @route   GET /api/prescriptions/consultation/:consultationId
// @access  Private (Patient or Doctor associated with it)
exports.getPrescriptionByConsultation = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({ consultationId: req.params.consultationId });
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found for this consultation' });
    }

    // Ensure the requesting user is the patient or the doctor
    if (
      prescription.patientId.toString() !== req.user.id &&
      prescription.doctorId.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: 'Unauthorized access to this prescription' });
    }

    res.json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
