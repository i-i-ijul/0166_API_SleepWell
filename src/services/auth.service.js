
const User = require('../models/user.model');
const RefreshToken = require('../models/refreshToken.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
require('dotenv').config();

// Generate Access Token
const generateAccessToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET belum dikonfigurasi!');
  }

  return jwt.sign(
    {
      id_user: user.id_user,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m'
    }
  );
};

// Generate Refresh Token
const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Hash Refresh Token
const hashRefreshToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

// Register
exports.register = async (data) => {
  const nama = data.nama.trim();
  const email = data.email.trim().toLowerCase();
  const password = data.password;

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) throw new Error('Email sudah terdaftar!');

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    nama,
    email,
    password: hashedPassword,
    total_poin: 0
  });

  const { password: _, ...userData } = user.toJSON();
  return userData;
};

// Login
exports.login = async (email, password) => {
  const user = await User.findOne({
    where: { email: email.trim().toLowerCase() }
  });

  if (!user) throw new Error('Email atau password salah!');

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Email atau password salah!');
  }

  const token = generateAccessToken(user);
  const refreshToken = generateRefreshToken();

  const refreshTokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(
    Date.now() +
    Number(process.env.JWT_REFRESH_EXPIRES_DAYS || 7) *
    24 * 60 * 60 * 1000
  );

  await RefreshToken.create({
    id_user: user.id_user,
    token_hash: refreshTokenHash,
    expires_at: expiresAt
  });

  const { password: _, ...userData } = user.toJSON();

  return {
    token,
    refreshToken,
    user: userData
  };
};

// Refresh Access Token + Refresh Token Rotation
exports.refresh = async (refreshToken) => {
  if (!refreshToken) {
    throw new Error('Refresh Token wajib dikirim!');
  }

  const tokenHash = hashRefreshToken(refreshToken);

  const transaction = await RefreshToken.sequelize.transaction();

  try {
    const storedToken = await RefreshToken.findOne({
      where: { token_hash: tokenHash },
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (!storedToken) {
      throw new Error('Refresh Token tidak valid!');
    }

    if (storedToken.revoked_at) {
      throw new Error('Refresh Token sudah digunakan!');
    }

    if (new Date(storedToken.expires_at) <= new Date()) {
      throw new Error('Refresh Token sudah kedaluwarsa!');
    }

    const user = await User.findByPk(storedToken.id_user, {
      transaction
    });

    if (!user) {
      throw new Error('Pengguna tidak ditemukan!');
    }

    // Revoke token lama
    storedToken.revoked_at = new Date();
    await storedToken.save({ transaction });

    // Buat token baru
    const newRefreshToken = generateRefreshToken();
    const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

    const expiresAt = new Date(
      Date.now() +
      Number(process.env.JWT_REFRESH_EXPIRES_DAYS || 7) *
      24 * 60 * 60 * 1000
    );

    await RefreshToken.create({
      id_user: user.id_user,
      token_hash: newRefreshTokenHash,
      expires_at: expiresAt
    }, { transaction });

    const newAccessToken = generateAccessToken(user);

    await transaction.commit();

    return {
      token: newAccessToken,
      refreshToken: newRefreshToken
    };

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

// Get Me
exports.getMe = async (id_user) => {
  const user = await User.findByPk(id_user, {
    attributes: { exclude: ['password'] }
  });

  if (!user) throw new Error('Pengguna tidak ditemukan!');

  return user;
};

// Logout
exports.logout = async (id_user) => {
  const [revokedCount] = await RefreshToken.update(
    {
      revoked_at: new Date()
    },
    {
      where: {
        id_user,
        revoked_at: null
      }
    }
  );

  return {
    revokedCount
  };
};