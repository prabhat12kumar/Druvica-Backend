const Product = require('../models/product');

// GET all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;
    const product = new Product({
      name, description, price, stock, category,
      createdBy: req.body.createdBy // later replace with req.user._id
    });
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update product
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all products added by a pharmacy
exports.getProductsByPharmacy = async (req, res) => {
  try {
    const products = await Product.find({ createdBy: req.params.pharmacyId });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update stock only
exports.updateStock = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { stock: req.body.stock },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get medicines from a pharmacy
exports.getMedicinesByPharmacy = async (req, res) => {
  try {
    const pharmacyId = req.params.pharmacyId;
    const products = await Product.find({ createdBy: pharmacyId });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
