
const SleepService = require('../services/sleep.service');

exports.getMany = async (req, res) => {
  try {
    const data = await SleepService.getMany(req.user.id_user);

    res.json({
      success: true,
      message: 'Data tidur berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};