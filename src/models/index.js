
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

