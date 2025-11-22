const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false
});

const db = {};
db.sequelize = sequelize;
//db.Sequelize = Sequelize;
db.Url = require('./urlModel')(sequelize, Sequelize);

module.exports = db;
