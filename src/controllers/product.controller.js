
const ProductService = require('../services/product.service');

exports.getMany = async (req, res) => {
  try {
    const data = await ProductService.getAll(req.query);

    res.json({
      success: true,
      message: 'Data produk berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getOne = async (req, res) => {
  try {
    const data = await ProductService.getById(req.params.id);

    res.json({
      success: true,
      message: 'Detail produk berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(404).json({
      success: false,
      message: err.message
    });
  }
};

exports.create = async (req, res) => {
  try {
    const data = await ProductService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Produk berhasil ditambahkan!',
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await ProductService.update(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: 'Produk berhasil diperbarui!',
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await ProductService.delete(req.params.id);

    res.json({
      success: true,
      message: 'Produk berhasil dihapus!',
      ...result
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};
