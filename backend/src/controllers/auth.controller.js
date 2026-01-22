const AuthService = require('../services/auth.service');
const User = require('../models/User');

class AuthController {
  static async register(req, res, next) {
    try {
      const { email, password, name } = req.body;

      // Validate input
      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Email, password, and name are required' });
      }

      const result = await AuthService.register({ email, password, name });
      res.status(201).json({ data: result, message: 'User registered successfully' });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const result = await AuthService.login({ email, password });
      res.json({ data: result, message: 'Login successful' });
    } catch (error) {
      next(error);
    }
  }

  static getMe(req, res) {
    res.json({ data: { user: req.user } });
  }

  static logout(req, res) {
    res.json({ message: 'Logged out successfully' });
  }
}

module.exports = AuthController;
