
const { Op } = require('sequelize');
const Sleep = require('../models/sleep.model');

// Helper: validasi format tanggal YYYY-MM-DD
const isValidDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  return !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date;
};

