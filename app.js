const express = require('express');
const dotenv = require('dotenv');
const db = require('./models');
const urlRoutes = require('./routes/urlRoutes');

dotenv.config();
const app = express();

app.use(express.json());

app.use('/api', urlRoutes);

db.sequelize.sync().then(() => {
  console.log('Database synchronized.')
});

module.exports = app;
