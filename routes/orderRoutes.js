const express = require('express');
const {
  createOrder,
  getOrdersByUser,
  getOrdersForPharmacy,
  updateOrderStatus
} = require('../controllers/orderController');

const router = express.Router();

router.post('/', createOrder);
router.get('/:userId', getOrdersByUser);
router.get('/pharmacy/:id', getOrdersForPharmacy);
router.patch('/:id/status', updateOrderStatus);

module.exports = router;
