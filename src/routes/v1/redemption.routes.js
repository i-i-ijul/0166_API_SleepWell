const express = require('express');
const router = express.Router();

const redemptionController = require('../../controllers/redemption.controller');
const redemptionValidation = require('../../validations/redemption.validation');

const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

router.use(authMiddleware);

// USER: Melakukan penukaran produk
router.post(
  '/',
  roleMiddleware(['user']),
  redemptionValidation.create,
  redemptionController.create
);

// USER: Melihat riwayat penukaran miliknya sendiri
router.get(
  '/history',
  roleMiddleware(['user']),
  redemptionController.getHistory
);

// ADMIN: Melihat seluruh transaksi penukaran
router.get(
  '/',
  roleMiddleware(['admin']),
  redemptionController.getMany
);

module.exports = router;