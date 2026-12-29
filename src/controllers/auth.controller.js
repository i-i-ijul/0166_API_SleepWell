
const AuthService = require('../services/auth.service');

// Register
exports.register = async (req, res) => {
  try {
    const user = await AuthService.register(req.body);

    res.status(201).json({
      message: 'Registrasi Berhasil',
      user
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await AuthService.login(email, password);

    res.status(200).json({
      message: 'Login Berhasil',
      ...result
    });
  } catch (error) {
    res.status(401).json({
      message: error.message
    });
  }
};

// Refresh Token
exports.refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    const result = await AuthService.refresh(refreshToken);

    res.status(200).json({
      message: 'Token berhasil diperbarui',
      ...result
    });
  } catch (error) {
    res.status(401).json({
      message: error.message
    });
  }
};

// Get Me
exports.getMe = async (req, res) => {
  try {
    const user = await AuthService.getMe(req.user.id_user);

    res.status(200).json({
      success: true,
      message: 'Data pengguna berhasil diambil',
      data: user
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// Logout
exports.logout = async (req, res) => {
  try {
    await AuthService.logout(req.user.id_user);

    res.status(200).json({
      message: 'Logout Berhasil'
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};