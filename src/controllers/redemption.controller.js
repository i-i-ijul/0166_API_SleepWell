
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
