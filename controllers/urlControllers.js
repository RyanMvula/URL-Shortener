const { createShortUrl, getOriginalUrl } = require('../services/urlServices');

const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) return res.status(400).json({ error: 'Original URL is required' });

    const url = await createShortUrl(originalUrl);
    const shortUrl = `${process.env.BASE_URL}/${url.shortCode}`;
    res.status(201).json({ shortUrl, originalUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const redirectToOriginal = async (req, res) => {
  try {
    const { code } = req.params;
    const url = await getOriginalUrl(code);

    if (url) {
      res.redirect(url.originalUrl);
    } else {
      res.status(404).json({ error: 'URL not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  shortenUrl,
  redirectToOriginal
};
