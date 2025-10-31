// server/routes/staffRoutes.js
const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');
const { protect, adminOnly } = require('../middleware/auth');

// Public read or protected depending on your choice.
// For now: allow read for authenticated users and allow create/update/delete for admins.
// If you prefer open endpoints remove protect/adminOnly.

router.get('/', protect, staffController.getAllStaff);          // GET /api/staff
router.post('/', protect, adminOnly, staffController.createStaff); // POST /api/staff
router.put('/:id', protect, adminOnly, staffController.updateStaff); // PUT /api/staff/:id
router.delete('/:id', protect, adminOnly, staffController.deleteStaff); // DELETE /api/staff/:id

module.exports = router;
