const express = require('express');
const PrescriptionController = require('../controllers/prescriptionController');
const authMiddleware = require('../middleware/authMiddleware');
const { isDoctorMiddleware, isPatientMiddleware } = require('../middleware/roleMiddleware');

const router = express.Router();

// Create prescription (Doctor only)
router.post('/', authMiddleware, isDoctorMiddleware, PrescriptionController.createPrescription);

// Get prescription by ID
router.get('/:id', authMiddleware, PrescriptionController.getPrescription);

// Get doctor's prescriptions
router.get('/doctor/list', authMiddleware, isDoctorMiddleware, PrescriptionController.getDoctorPrescriptions);

// Get patient's prescriptions
router.get('/patient/list', authMiddleware, isPatientMiddleware, PrescriptionController.getPatientPrescriptions);

// Update prescription (Doctor only)
router.put('/:id', authMiddleware, isDoctorMiddleware, PrescriptionController.updatePrescription);

// Delete prescription (Doctor only)
router.delete('/:id', authMiddleware, isDoctorMiddleware, PrescriptionController.deletePrescription);

// Get all doctors
router.get('/doctors/list', authMiddleware, PrescriptionController.getAllDoctors);

module.exports = router;
