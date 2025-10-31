// server/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/orderController');

// List all orders
router.get('/', controller.getOrders);

// Create order
router.post('/', controller.createOrder);

// Read single order
router.get('/:id', controller.getOrderById);

// Update order
router.put('/:id', controller.updateOrder);

// Delete order
router.delete('/:id', controller.deleteOrder);

module.exports = router;
