const express = require('express');
const {
  bookAppointment,
  getAppointmentsByUser,
  addNotes,
  addPrescription
} = require('../controllers/appointmentController');

const router = express.Router();

router.post('/', bookAppointment);
router.get('/:id', getAppointmentsByUser);
router.patch('/:id/notes', addNotes);
router.patch('/:id/prescription', addPrescription);

module.exports = router;
