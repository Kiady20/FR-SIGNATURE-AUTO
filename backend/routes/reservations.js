const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reservationController');

// Public routes
router.post('/', ctrl.createReservation);           // Soumettre une réservation
router.get('/:id', ctrl.getReservationById);        // Voir une réservation

// Admin routes (à protéger avec mot de passe en production)
router.get('/', ctrl.getAllReservations);            // Toutes les réservations
router.patch('/:id/status', ctrl.updateReservationStatus); // Changer le statut
router.delete('/:id', ctrl.deleteReservation);      // Supprimer

module.exports = router;
