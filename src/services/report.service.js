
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

// GET: mengambil laporan tidur mingguan
exports.getWeekly = async (id_user, query) => {
  const { startDate, endDate } = query;

  if (!startDate || !endDate) {
    throw new Error('Rentang tanggal wajib diisi!');
  }

  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    throw new Error('Format tanggal harus YYYY-MM-DD!');
  }

  if (startDate > endDate) {
    throw new Error('Tanggal awal tidak boleh melebihi tanggal akhir!');
  }

  const sleeps = await Sleep.findAll({
    where: {
      id_user,
      sleep_date: {
        [Op.between]: [startDate, endDate]
      }
    },
    order: [['sleep_date', 'ASC']]
  });

  const totalRecords = sleeps.length;

  const totalDuration = sleeps.reduce(
    (total, sleep) => total + sleep.duration_minutes,
    0
  );

  const totalPoints = sleeps.reduce(
    (total, sleep) => total + sleep.points_earned,
    0
  );

  const averageDuration = totalRecords > 0
    ? Math.round(totalDuration / totalRecords)
    : 0;

  const categorySummary = {
    Kurang: 0,
    Ideal: 0,
    Berlebih: 0
  };

  sleeps.forEach((sleep) => {
    categorySummary[sleep.sleep_category]++;
  });

  return {
    start_date: startDate,
    end_date: endDate,
    total_records: totalRecords,
    total_duration_minutes: totalDuration,
    average_duration_minutes: averageDuration,
    average_duration_hours: Number(
      (averageDuration / 60).toFixed(2)
    ),
    total_points: totalPoints,
    category_summary: categorySummary,
    sleep_logs: sleeps
  };
};
