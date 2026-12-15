
const { body } = require('express-validator');

exports.create = [
  body('id_product')
    .notEmpty().withMessage('Produk wajib dipilih')
    .isInt({ gt: 0 }).withMessage('ID produk tidak valid')
];
