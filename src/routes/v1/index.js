
const express = require('express');

const router = express.Router();

const authRoutes = require('./auth.routes');
const sleepRoutes = require('./sleep.routes');
const reportRoutes = require('./report.routes');
const productRoutes = require('./product.routes');
const redemptionRoutes = require('./redemption.routes');

router.use('/auth', authRoutes);
router.use('/sleep', sleepRoutes);
router.use('/reports', reportRoutes);
router.use('/products', productRoutes);
router.use('/redemptions', redemptionRoutes);

module.exports = router;
