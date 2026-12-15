
const Product = require('../models/product.model');

// GET: mengambil seluruh produk
exports.getMany = async () => {
  const products = await Product.findAll({
    order: [['id_product', 'DESC']]
  });

  return products;
};

// GET: mengambil satu produk berdasarkan ID
exports.getOne = async (id_product) => {
  const product = await Product.findByPk(id_product);

  if (!product) {
    throw new Error('Produk tidak ditemukan!');
  }

  return product;
};

// POST: menambahkan produk baru
exports.create = async (data) => {
  const product = await Product.create({
    product_name: data.product_name,
    description: data.description,
    category: data.category,
    points_required: data.points_required,
    stock: data.stock
  });

  return product;
};