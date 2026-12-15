
const sequelize = require('../config/database');

const User = require('./user.model');
const Sleep = require('./sleep.model');
const Product = require('./product.model');
const Redemption = require('./redemption.model');

// Relasi User dengan Sleep
User.hasMany(Sleep, {
  foreignKey: 'id_user',
  as: 'sleepLogs'
});

Sleep.belongsTo(User, {
  foreignKey: 'id_user',
  as: 'user'
});

// Relasi User dengan Redemption
User.hasMany(Redemption, {
  foreignKey: 'id_user',
  as: 'redemptions'
});

Redemption.belongsTo(User, {
  foreignKey: 'id_user',
  as: 'user'
});

// Relasi Product dengan Redemption
Product.hasMany(Redemption, {
  foreignKey: 'id_product',
  as: 'redemptions'
});

Redemption.belongsTo(Product, {
  foreignKey: 'id_product',
  as: 'product'
});

// Mengumpulkan seluruh model
const db = {
  sequelize,
  User,
  Sleep,
  Product,
  Redemption
};

// Fungsi koneksi database
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database Connected...');

    await sequelize.sync();
    console.log('Database Synchronized!');
  } catch (error) {
    console.error('Connection Error:', error);
    throw error;
  }
};

module.exports = { db, connectDB };
