const express = require('express');
const {
  addToCart,
  getCart,
  updateQuantity,
  removeFromCart
} = require('../controllers/cartController');

const router = express.Router();

router.post('/', addToCart);
router.get('/:userId', getCart);
router.put('/:id', updateQuantity);
router.delete('/:id', removeFromCart);

module.exports = router;
