// server/routes/publicOrderRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/publicOrderController');

// Only frontend-facing simple routes
router.post('/', controller.createPublicOrder);
router.get('/:id', controller.getPublicOrderById);

module.exports = router;
