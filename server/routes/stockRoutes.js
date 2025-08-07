const express = require('express');
const router = express.Router();
const { getMarketData, getStockHistory, getTopMovers, getMostTraded, getFullMarketMovers, getStockDetails } = require('../controllers/stockController.js');

router.get('/market-data', getMarketData);
router.get('/top-movers', getTopMovers);
router.get('/history/:ticker', getStockHistory);
router.get('/most-traded', getMostTraded);
router.get('/market-movers', getFullMarketMovers);


router.get('/details/:ticker', getStockDetails);

module.exports = router;