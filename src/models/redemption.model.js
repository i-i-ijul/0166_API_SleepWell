const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Redemption = sequelize.define('Redemption', {
  id_transaksi: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_product: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  points_spent: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'poin',
  timestamps: false
});

module.exports = Redemption;