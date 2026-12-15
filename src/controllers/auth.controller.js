const AuthService = require('../services/auth.service');

exports.register = async (req, res) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json({ message: 'Registrasi Berhasil', data: user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};