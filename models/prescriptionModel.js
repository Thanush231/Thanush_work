const db = require('../config/db');

class PrescriptionModel {
  static createPrescription(doctor_id, patient_id, medication_name, dosage, frequency, duration, description, issue_date, expiry_date) {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO prescriptions (doctor_id, patient_id, medication_name, dosage, frequency, duration, description, issue_date, expiry_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [doctor_id, patient_id, medication_name, dosage, frequency, duration, description, issue_date, expiry_date],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
  }

  static getPrescriptionById(id) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT p.*, 
               d.full_name as doctor_name, 
               pa.full_name as patient_name
        FROM prescriptions p
        JOIN users d ON p.doctor_id = d.id
        JOIN users pa ON p.patient_id = pa.id
        WHERE p.id = ?
      `;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static getPrescriptionsByDoctor(doctor_id) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT p.*, pa.full_name as patient_name
        FROM prescriptions p
        JOIN users pa ON p.patient_id = pa.id
        WHERE p.doctor_id = ?
      `;
      db.all(sql, [doctor_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static getPrescriptionsByPatient(patient_id) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT p.*, d.full_name as doctor_name
        FROM prescriptions p
        JOIN users d ON p.doctor_id = d.id
        WHERE p.patient_id = ?
      `;
      db.all(sql, [patient_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static updatePrescription(id, medication_name, dosage, frequency, duration, expiry_date) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE prescriptions SET medication_name = ?, dosage = ?, frequency = ?, duration = ?, expiry_date = ? WHERE id = ?',
        [medication_name, dosage, frequency, duration, expiry_date, id],
        function(err) {
          if (err) reject(err);
          else resolve(this.changes > 0);
        }
      );
    });
  }

  static deletePrescription(id) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM prescriptions WHERE id = ?', [id], function(err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }

  static checkOwnership(prescription_id, doctor_id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id FROM prescriptions WHERE id = ? AND doctor_id = ?', [prescription_id, doctor_id], (err, row) => {
        if (err) reject(err);
        else resolve(!!row);
      });
    });
  }

  static checkPatientAccess(prescription_id, patient_id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id FROM prescriptions WHERE id = ? AND patient_id = ?', [prescription_id, patient_id], (err, row) => {
        if (err) reject(err);
        else resolve(!!row);
      });
    });
  }
}

module.exports = PrescriptionModel;
