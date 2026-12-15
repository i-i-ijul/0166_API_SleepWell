const express = require('express');
const router = express.Router();

const reportController = require('../../controllers/report.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.use(authMiddleware);

// USER: Melihat laporan tidur mingguan miliknya
router.get('/weekly', reportController.getWeekly);

module.exports = router;