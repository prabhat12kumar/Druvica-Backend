const CartItem = require('../models/cart');

// Add to cart
exports.addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;
  try {
    let item = await CartItem.findOne({ userId, productId });
    if (item) {
      item.quantity += quantity;
      await item.save();
    } else {
      item = await CartItem.create({ userId, productId, quantity });
    }
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get cart items for a user
exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.find({ userId: req.params.userId }).populate('productId');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update quantity
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const updated = await CartItem.findByIdAndUpdate(req.params.id, { quantity }, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
