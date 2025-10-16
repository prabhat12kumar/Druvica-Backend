const Appointment = require('../models/appointment');

// Book new appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, time } = req.body;
    const appointment = await Appointment.create({ patientId, doctorId, date, time });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all appointments for a user (patient or doctor)
exports.getAppointmentsByUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const appointments = await Appointment.find({
      $or: [{ patientId: userId }, { doctorId: userId }]
    }).populate('doctorId').populate('patientId');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add doctor notes
exports.addNotes = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { notes: req.body.notes },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Add prescription
exports.addPrescription = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { prescription: req.body.prescription },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
