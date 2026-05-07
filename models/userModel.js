const db = require('../config/db');
const bcrypt = require('bcryptjs');

class UserModel {
  static createUser(email, password, full_name, role, specialization = null) {
    return new Promise((resolve, reject) => {
      const hashedPassword = bcrypt.hashSync(password, 10);
      db.run(
        'INSERT INTO users (email, password, full_name, role, specialization) VALUES (?, ?, ?, ?, ?)',
        [email, hashedPassword, full_name, role, specialization],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
  }

  static findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, email, full_name, role, specialization FROM users WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static getAllDoctors() {
    return new Promise((resolve, reject) => {
      db.all("SELECT id, email, full_name, specialization FROM users WHERE role = 'doctor'", [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  static updateUser(id, full_name, specialization) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE users SET full_name = ?, specialization = ? WHERE id = ?',
        [full_name, specialization, id],
        function(err) {
          if (err) reject(err);
          else resolve(this.changes > 0);
        }
      );
    });
  }
}

module.exports = UserModel;
