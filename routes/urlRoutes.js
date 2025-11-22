const express = require('express');
const router = express.Router();

const { shortenUrl, redirectToOriginal } = require('../controllers/urlControllers');

router.post('/shorten', shortenUrl);

router.get('/:code', redirectToOriginal);

module.exports = router;

