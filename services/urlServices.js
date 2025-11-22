const { Url } = require('../models');
const generateShortCode = require('../utils/generateShortCode');

const createShortUrl = async (originalUrl) => {
  const shortCode = await generateShortCode();
  const newUrl = await Url.create({ originalUrl, shortCode });
  return newUrl;
};

const getOriginalUrl = async (shortCode) => {
  return await Url.findOne({ where: { shortCode } });
};

module.exports = {
  createShortUrl,
  getOriginalUrl
};
