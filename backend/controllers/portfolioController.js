const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/portfolio.json');

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

// GET all portfolio items (optionally filtered by category)
function getAllPortfolio(req, res) {
  try {
    const db = readDB();
    const { category } = req.query;

    let items = db.portfolio;
    if (category && category !== 'all') {
      items = items.filter(item => item.category === category);
    }

    res.json({ success: true, count: items.length, portfolio: items });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

module.exports = { getAllPortfolio };
