const User = require('../models/user');

// Get pharmacies near a location
exports.getNearbyPharmacies = async (req, res) => {
  try {
    const { lng, lat, distance } = req.query;

    if (!lng || !lat) {
      return res.status(400).json({ message: "Please provide lng and lat in query" });
    }

    const pharmacies = await User.find({
      role: 'pharmacy',
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(distance) || 5000 // default = 5 km
        }
      }
    });

    res.json(pharmacies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
