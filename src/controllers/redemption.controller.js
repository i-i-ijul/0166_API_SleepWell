
const RedemptionService = require('../services/redemption.service');

exports.create = async (req, res) => {
  try {
    const data = await RedemptionService.create(
      req.user.id_user,
      req.body
    );

    res.status(201).json({
      success: true,
      message: 'Penukaran produk berhasil!',
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const data = await RedemptionService.getHistory(
      req.user.id_user
    );

    res.json({
      success: true,
      message: 'Riwayat penukaran berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getMany = async (req, res) => {
  try {
    const data = await RedemptionService.getAll();

    res.json({
      success: true,
      message: 'Data transaksi berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};