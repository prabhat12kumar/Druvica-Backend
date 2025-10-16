const Order = require('../models/order');
const Product = require('../models/product');

// Create an order
exports.createOrder = async (req, res) => {
  try {
    const { userId, products, totalAmount } = req.body;

    const order = new Order({
      userId,
      products,
      totalAmount,
      status: 'Pending'
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all orders for a user
exports.getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).populate('products.productId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get orders that include products from a pharmacy
exports.getOrdersForPharmacy = async (req, res) => {
  try {
    const pharmacyId = req.params.id;

    const orders = await Order.find().populate('products.productId');
    const filtered = orders.filter(order =>
      order.products.some(p => p.productId.createdBy.toString() === pharmacyId)
    );

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Pharmacy updates order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};