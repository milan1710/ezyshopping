// server/controllers/staffController.js
const Staff = require('../models/Staff');
const bcrypt = require('bcryptjs');

/**
 * GET /api/staff
 * Returns array of staff members
 */
exports.getAllStaff = async (req, res, next) => {
  try {
    const staff = await Staff.find().select('-password').sort({ createdAt: -1 });
    res.json(staff);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/staff
 * Create new staff member
 */
exports.createStaff = async (req, res, next) => {
  try {
    const { name, email, category, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    // check duplicate email
    const exists = await Staff.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return res.status(400).json({ message: 'Email already in use.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const staff = new Staff({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      category: category || 'staff',
      password: hashed
    });

    const saved = await staff.save();
    const toReturn = saved.toObject();
    delete toReturn.password;

    res.status(201).json(toReturn);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/staff/:id
 * Update staff member (name/email/category/password optional)
 */
exports.updateStaff = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, email, category, password } = req.body;

    const staff = await Staff.findById(id);
    if (!staff) return res.status(404).json({ message: 'Staff member not found.' });

    if (email && email.toLowerCase().trim() !== staff.email) {
      const emailTaken = await Staff.findOne({ email: email.toLowerCase().trim(), _id: { $ne: id } });
      if (emailTaken) return res.status(400).json({ message: 'Email already in use by another account.' });
      staff.email = email.toLowerCase().trim();
    }

    if (name) staff.name = name.trim();
    if (category) staff.category = category;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      staff.password = await bcrypt.hash(password, salt);
    }

    const updated = await staff.save();
    const toReturn = updated.toObject();
    delete toReturn.password;
    res.json(toReturn);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/staff/:id
 */
exports.deleteStaff = async (req, res, next) => {
  try {
    const id = req.params.id;
    const removed = await Staff.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: 'Staff not found.' });
    res.json({ message: 'Staff removed.' });
  } catch (err) {
    next(err);
  }
};
