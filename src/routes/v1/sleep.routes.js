const express = require('express');
const router = express.Router();
const sleepController = require('../../controllers/sleep.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.use(authMiddleware);

router.get('/:id_tidur', sleepController.getOne);
router.put('/:id_tidur', sleepController.update);
router.delete('/:id_tidur', sleepController.remove);

module.exports = router;