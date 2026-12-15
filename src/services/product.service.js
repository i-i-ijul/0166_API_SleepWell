
const Product = require('../models/product.model');

// GET: mengambil seluruh produk
exports.getMany = async () => {
  const products = await Product.findAll({
    order: [['id_product', 'DESC']]
  });

  return products;
};