const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Register
exports.register = async (data) => {
  const nama = data.nama.trim();
  const email = data.email.trim().toLowerCase();
  const password = data.password;

  const existingUser = await User.findOne({
    where: { email }
  });

  if (existingUser) {
    throw new Error('Email sudah terdaftar!');
  }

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

