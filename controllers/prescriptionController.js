const PrescriptionModel = require('../models/prescriptionModel');
const UserModel = require('../models/userModel');

class PrescriptionController {
  static async createPrescription(req, res) {
    try {
      const { patient_id, medication_name, dosage, frequency, duration, issue_date, expiry_date } = req.body;
      const doctor_id = req.user.id;

      if (!patient_id || !medication_name || !dosage || !frequency || !duration || !issue_date || !expiry_date) {
        return res.status(400).json({ success: false, message: 'Missing fields' });
      }

      const patient = await UserModel.findById(patient_id);
      if (!patient || patient.role !== 'patient') {
        return res.status(400).json({ success: false, message: 'Patient not found' });
      }

      const id = await PrescriptionModel.createPrescription(doctor_id, patient_id, medication_name, dosage, frequency, duration, '', issue_date, expiry_date);
      const prescription = await PrescriptionModel.getPrescriptionById(id);

      res.status(201).json({ success: true, message: 'Prescription created', prescription });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async getPrescription(req, res) {
    try {
      const prescription = await PrescriptionModel.getPrescriptionById(req.params.id);
      if (!prescription) {
        return res.status(404).json({ success: false, message: 'Not found' });
      }

      // Doctor views their prescriptions, Patient views assigned prescriptions
      if (req.user.role === 'doctor' && prescription.doctor_id !== req.user.id) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }
      if (req.user.role === 'patient' && prescription.patient_id !== req.user.id) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }

      res.status(200).json({ success: true, prescription });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async getDoctorPrescriptions(req, res) {
    try {
      const prescriptions = await PrescriptionModel.getPrescriptionsByDoctor(req.user.id);
      res.status(200).json({ success: true, count: prescriptions.length, prescriptions });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async getPatientPrescriptions(req, res) {
    try {
      const prescriptions = await PrescriptionModel.getPrescriptionsByPatient(req.user.id);
      res.status(200).json({ success: true, count: prescriptions.length, prescriptions });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async updatePrescription(req, res) {
    try {
      const { medication_name, dosage, frequency, duration, expiry_date } = req.body;

      const isOwner = await PrescriptionModel.checkOwnership(req.params.id, req.user.id);
      if (!isOwner) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }

      await PrescriptionModel.updatePrescription(req.params.id, medication_name, dosage, frequency, duration, expiry_date);
      const prescription = await PrescriptionModel.getPrescriptionById(req.params.id);

      res.status(200).json({ success: true, message: 'Updated', prescription });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async deletePrescription(req, res) {
    try {
      const isOwner = await PrescriptionModel.checkOwnership(req.params.id, req.user.id);
      if (!isOwner) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }

      await PrescriptionModel.deletePrescription(req.params.id);
      res.status(200).json({ success: true, message: 'Deleted' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async getAllDoctors(req, res) {
    try {
      const doctors = await UserModel.getAllDoctors();
      res.status(200).json({ success: true, doctors });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }
}

module.exports = PrescriptionController;
