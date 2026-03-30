const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/portfolioController');

router.get('/', ctrl.getAllPortfolio);  // GET /api/portfolio?category=racing

module.exports = router;
