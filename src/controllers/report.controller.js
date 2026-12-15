
const ReportService = require('../services/report.service');

exports.getWeekly = async (req, res) => {
  try {
    const data = await ReportService.getWeekly(
      req.user.id_user,
      req.query
    );

    res.json({
      success: true,
      message: 'Laporan mingguan berhasil diambil!',
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};
