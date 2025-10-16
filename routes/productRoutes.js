const express = require('express');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByPharmacy, 
  updateStock ,
  getMedicinesByPharmacy
} = require('../controllers/productController');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.get('/pharmacy/:pharmacyId', getProductsByPharmacy);
router.patch('/:id/stock', updateStock);
router.get('/pharmacy/:pharmacyId/medicines', getMedicinesByPharmacy);


module.exports = router;
