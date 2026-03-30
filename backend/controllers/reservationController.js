const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, '../data/reservations.json');

// ─── Helper: read/write JSON "database" ───────────────────────────────────────
function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── GET all reservations (admin view) ────────────────────────────────────────
function getAllReservations(req, res) {
  try {
    const db = readDB();
    // Sort by date descending (newest first)
    const sorted = db.reservations.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    res.json({ success: true, count: sorted.length, reservations: sorted });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

// ─── POST create a new reservation ───────────────────────────────────────────
function createReservation(req, res) {
  try {
    const { name, email, phone, eventType, eventDate, location, message } = req.body;

    // Validation
    if (!name || !email || !eventType) {
      return res.status(400).json({
        success: false,
        message: 'Les champs Nom, Email et Type d\'événement sont obligatoires.'
      });
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Email invalide.' });
    }

    const db = readDB();

    const newReservation = {
      id: uuidv4(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      eventType,
      eventDate: eventDate || '',
      location: location ? location.trim() : '',
      message: message ? message.trim() : '',
      status: 'pending',       // pending | confirmed | cancelled
      createdAt: new Date().toISOString()
    };

    db.reservations.push(newReservation);
    writeDB(db);

    console.log(`✅ Nouvelle réservation: ${newReservation.name} (${newReservation.eventType})`);

    res.status(201).json({
      success: true,
      message: `Merci ${newReservation.name} ! Votre demande a bien été reçue. Faniry vous contactera sous 24-48h.`,
      reservation: {
        id: newReservation.id,
        name: newReservation.name,
        eventType: newReservation.eventType,
        status: newReservation.status
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

// ─── GET single reservation by ID ─────────────────────────────────────────────
function getReservationById(req, res) {
  try {
    const db = readDB();
    const reservation = db.reservations.find(r => r.id === req.params.id);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Réservation introuvable.' });
    }
    res.json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

// ─── PATCH update reservation status (admin) ─────────────────────────────────
function updateReservationStatus(req, res) {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Statut invalide.' });
    }

    const db = readDB();
    const idx = db.reservations.findIndex(r => r.id === req.params.id);

    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Réservation introuvable.' });
    }

    db.reservations[idx].status = status;
    db.reservations[idx].updatedAt = new Date().toISOString();
    writeDB(db);

    res.json({ success: true, message: 'Statut mis à jour.', reservation: db.reservations[idx] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

// ─── DELETE reservation ───────────────────────────────────────────────────────
function deleteReservation(req, res) {
  try {
    const db = readDB();
    const idx = db.reservations.findIndex(r => r.id === req.params.id);

    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Réservation introuvable.' });
    }

    db.reservations.splice(idx, 1);
    writeDB(db);

    res.json({ success: true, message: 'Réservation supprimée.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
}

module.exports = {
  getAllReservations,
  createReservation,
  getReservationById,
  updateReservationStatus,
  deleteReservation
};
