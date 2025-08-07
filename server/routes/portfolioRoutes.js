const express = require('express');
const router = express.Router();
const { getUserHoldings } = require('../controllers/portfolioController.js');

// We'll assume a static user for now, but this is ready for dynamic user IDs
// GET /api/portfolio/1/holdings
router.get('/:userId/holdings', getUserHoldings);

module.exports = router;