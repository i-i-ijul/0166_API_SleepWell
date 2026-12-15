
const Redemption = require('../models/redemption.model');
const User = require('../models/user.model');
const Product = require('../models/product.model');
const sequelize = require('../config/database');

// POST: melakukan penukaran produk
exports.create = async (id_user, id_product) => {
  return await sequelize.transaction(async (transaction) => {

    // Mengunci data pengguna selama transaksi
    const user = await User.findByPk(id_user, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (!user) {
      throw new Error('Pengguna tidak ditemukan!');
    }

    // Mengunci data produk selama transaksi
    const product = await Product.findByPk(id_product, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (!product) {
      throw new Error('Produk tidak ditemukan!');
    }

    // Memeriksa stok produk
    if (product.stock <= 0) {
      throw new Error('Stok produk habis!');
    }

    // Memeriksa kecukupan poin pengguna
    if (user.total_poin < product.points_required) {
      throw new Error('Poin kamu tidak mencukupi!');
    }

    const points_spent = product.points_required;

    // Mengurangi saldo poin pengguna
    await user.decrement('total_poin', {
      by: points_spent,
      transaction
    });

    // Mengurangi stok produk
    await product.decrement('stock', {
      by: 1,
      transaction
    });

    // Membuat catatan transaksi
    const redemption = await Redemption.create({
      id_user,
      id_product,
      status: 'Menunggu Diambil',
      points_spent
    }, { transaction });

    return redemption;
  });
};

// GET: mengambil riwayat penukaran pengguna
exports.getHistory = async (id_user) => {
  const history = await Redemption.findAll({
    where: { id_user },
    include: [
      {
        model: Product,
        as: 'product'
      }
    ],
    order: [['id_transaksi', 'DESC']]
  });

  return history;
};

// GET: mengambil seluruh transaksi untuk admin
exports.getMany = async () => {
  const redemptions = await Redemption.findAll({
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id_user', 'nama', 'email']
      },
      {
        model: Product,
        as: 'product'
      }
    ],
    order: [['id_transaksi', 'DESC']]
  });

  return redemptions;
};

// PUT: memperbarui status transaksi oleh admin
exports.updateStatus = async (id_transaksi, status) => {
  const redemption = await Redemption.findByPk(id_transaksi);

  if (!redemption) {
    throw new Error('Transaksi penukaran tidak ditemukan!');
  }

  const allowedStatuses = [
    'Menunggu Diambil',
    'Selesai'
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error('Status transaksi tidak valid!');
  }

  await redemption.update({ status });

  return redemption;
};
