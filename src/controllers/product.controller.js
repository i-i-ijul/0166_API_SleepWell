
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