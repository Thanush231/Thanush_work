const UserModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

class AuthController {
  static async register(req, res) {
    try {
      const { email, password, full_name, role, specialization } = req.body;

      if (!email || !password || !full_name || !role) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email already exists' });
      }

      const userId = await UserModel.createUser(email, password, full_name, role, specialization);
      const user = await UserModel.findById(userId);

      res.status(201).json({
        success: true,
        message: 'User registered',
        user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' });
      }

      const user = await UserModel.findByEmail(email);
      if (!user) {
        return res.status(400).json({ success: false, message: 'Invalid credentials' });
      }

      const validPassword = UserModel.verifyPassword(password, user.password);
      if (!validPassword) {
        return res.status(400).json({ success: false, message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'secret-key',
        { expiresIn: '7d' }
      );

      res.status(200).json({
        success: true,
        message: 'Login successful',
        token: token,
        user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await UserModel.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      res.status(200).json({ success: true, user });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }

  static async updateProfile(req, res) {
    try {
      const { full_name, specialization } = req.body;
      await UserModel.updateUser(req.user.id, full_name || '', specialization || '');
      
      const user = await UserModel.findById(req.user.id);
      res.status(200).json({ success: true, message: 'Profile updated', user });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error: ' + error.message });
    }
  }
}

module.exports = AuthController;
