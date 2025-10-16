const express = require('express');
const { getNearbyPharmacies } = require('../controllers/pharmacyController');

const router = express.Router();

router.get('/nearby', getNearbyPharmacies);

module.exports = router;
