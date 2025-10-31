// server/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');

// GET all products
router.get('/', productCtrl.getProducts);

// GET single product by id  <-- important: add this
router.get('/:id', productCtrl.getProductById);

// POST create
router.post('/', productCtrl.createProduct);

// PUT update
router.put('/:id', productCtrl.updateProduct);

// DELETE
router.delete('/:id', productCtrl.deleteProduct);

module.exports = router;
