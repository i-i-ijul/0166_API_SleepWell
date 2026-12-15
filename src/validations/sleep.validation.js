
const { body } = require('express-validator');

exports.create = [
  body('sleep_date')
    .notEmpty().withMessage('Tanggal tidur wajib diisi')
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal harus YYYY-MM-DD'),

  body('bedtime')
    .notEmpty().withMessage('Waktu mulai tidur wajib diisi')
    .isISO8601().withMessage('Format waktu tidur tidak valid'),

  body('wake_time')
    .notEmpty().withMessage('Waktu bangun wajib diisi')
    .isISO8601().withMessage('Format waktu bangun tidak valid')
];

exports.update = [
  body('sleep_date')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal harus YYYY-MM-DD'),

  body('bedtime')
    .optional()
    .isISO8601().withMessage('Format waktu tidur tidak valid'),

  body('wake_time')
    .optional()
    .isISO8601().withMessage('Format waktu bangun tidak valid')
];
