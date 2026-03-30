const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const reservationRoutes = require('./backend/routes/reservations');
const portfolioRoutes = require('./backend/routes/portfolio');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'frontend')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/reservations', reservationRoutes);
app.use('/api/portfolio', portfolioRoutes);

// ─── Catch-all: serve index.html for all page routes ─────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚗 FR SIGNATURE AUTO server running!`);
  console.log(`📸 Open in browser: http://localhost:${PORT}`);
  console.log(`🔧 API available at: http://localhost:${PORT}/api\n`);
});
