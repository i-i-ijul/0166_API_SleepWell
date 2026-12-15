
const { body } = require('express-validator');

exports.create = [
  body('product_name')
    .trim()
    .notEmpty().withMessage('Nama produk wajib diisi')
    .isLength({ max: 100 }).withMessage('Nama produk maksimal 100 karakter'),

  body('description')
    .trim()
    .notEmpty().withMessage('Deskripsi wajib diisi'),

  body('category')
    .trim()
    .notEmpty().withMessage('Kategori wajib diisi')
    .isLength({ max: 100 }).withMessage('Kategori maksimal 100 karakter'),

  body('points_required')
    .notEmpty().withMessage('Poin yang dibutuhkan wajib diisi')
    .isInt({ gt: 0 }).withMessage('Poin harus berupa bilangan bulat positif'),

  body('stock')
    .notEmpty().withMessage('Stok wajib diisi')
    .isInt({ min: 0 }).withMessage('Stok tidak boleh negatif')
];

exports.update = [
  body('product_name')
    .optional()
    .trim()
    .notEmpty().withMessage('Nama produk tidak boleh kosong')
    .isLength({ max: 100 }).withMessage('Nama produk maksimal 100 karakter'),

  body('description')
    .optional()
    .trim()
    .notEmpty().withMessage('Deskripsi tidak boleh kosong'),

  body('category')
    .optional()
    .trim()
    .notEmpty().withMessage('Kategori tidak boleh kosong')
    .isLength({ max: 100 }).withMessage('Kategori maksimal 100 karakter'),

  body('points_required')
    .optional()
    .isInt({ gt: 0 }).withMessage('Poin harus berupa bilangan bulat positif'),

  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Stok tidak boleh negatif')
];
