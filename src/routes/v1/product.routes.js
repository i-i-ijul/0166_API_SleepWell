const express = require('express');
const router = express.Router();

const productController = require('../../controllers/product.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

router.use(authMiddleware);

// GET: Semua pengguna yang sudah login
router.get('/', productController.getMany);
router.get('/:id_product', productController.getOne);

// POST, PUT, DELETE: Khusus admin
router.post('/', roleMiddleware(['admin']), productController.create);
router.put('/:id_product', roleMiddleware(['admin']), productController.update);
router.delete('/:id_product', roleMiddleware(['admin']), productController.remove);

module.exports = router;