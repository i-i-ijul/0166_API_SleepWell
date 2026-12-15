const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sleep = sequelize.define('Sleep', {
  id_tidur: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sleep_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  bedtime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  wake_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duration_minutes: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sleep_category: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  is_warning: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  points_earned: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'sleep_logs',
  timestamps: false
});

module.exports = Sleep;