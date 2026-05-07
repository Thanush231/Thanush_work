-- HealthTech Prescription Management System - Database Schema
-- Created: May 7, 2026
-- Database: SQLite3

-- Users Table (Doctors and Patients)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT CHECK(role IN ('doctor', 'patient')) NOT NULL,
    specialization TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Prescriptions Table
CREATE TABLE IF NOT EXISTS prescriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    doctor_id INTEGER NOT NULL,
    patient_id INTEGER NOT NULL,
    medication_name TEXT NOT NULL,
    dosage TEXT NOT NULL,
    frequency TEXT NOT NULL,
    duration TEXT NOT NULL,
    description TEXT,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status TEXT DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (doctor_id) REFERENCES users(id),
    FOREIGN KEY (patient_id) REFERENCES users(id)
);

-- Sample Data (Optional - Uncomment to use)
-- INSERT INTO users (email, password, full_name, role, specialization) VALUES 
-- ('doctor@test.com', '$2b$10$hash...', 'Dr. John', 'doctor', 'Cardiology'),
-- ('patient@test.com', '$2b$10$hash...', 'John Patient', 'patient', NULL);

-- INSERT INTO prescriptions (doctor_id, patient_id, medication_name, dosage, frequency, duration, issue_date, expiry_date) VALUES 
-- (1, 2, 'Aspirin', '500mg', 'Twice daily', '7 days', '2024-05-07', '2024-06-07');
