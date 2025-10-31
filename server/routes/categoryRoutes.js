// routes/categoryRoutes.js
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

/**
 * Category schema:
 * - name (string)
 * - slug (string)
 * - isActive (bool)
 * - subcategories: [{ _id, name }]
 */
const SubcategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }
}, { _id: true });

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, trim: true, lowercase: true, unique: true },
  isActive: { type: Boolean, default: true },
  subcategories: { type: [SubcategorySchema], default: [] }
}, { timestamps: true });

const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

function makeSlug(name = '') {
  return String(name).trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}

/**
 * GET /api/categories
 */
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, data: categories });
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ success: false, message: 'Error fetching categories', error: err.message });
  }
});

/**
 * POST /api/categories
 * body: { name }
 */
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Category name required' });
    }
    const slug = makeSlug(name);
    const existing = await Category.findOne({ slug });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Category already exists' });
    }
    const category = await Category.create({ name: String(name).trim(), slug });
    res.status(201).json({ success: true, message: 'Category created', data: category });
  } catch (err) {
    console.error('Error creating category:', err);
    res.status(500).json({ success: false, message: 'Error creating category', error: err.message });
  }
});

/**
 * PUT /api/categories/:id
 * body: { name?, isActive? }
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, isActive } = req.body;
    const update = {};
    if (name && String(name).trim()) {
      update.name = String(name).trim();
      update.slug = makeSlug(name);
    }
    if (typeof isActive === 'boolean') update.isActive = isActive;

    const cat = await Category.findByIdAndUpdate(id, update, { new: true });
    if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Category updated', data: cat });
  } catch (err) {
    console.error('Error updating category:', err);
    res.status(500).json({ success: false, message: 'Error updating category', error: err.message });
  }
});

/**
 * DELETE /api/categories/:id
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cat = await Category.findByIdAndDelete(id);
    if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) {
    console.error('Error deleting category:', err);
    res.status(500).json({ success: false, message: 'Error deleting category', error: err.message });
  }
});

/**
 * POST /api/categories/:id/subcategories
 * body: { name }
 */
router.post('/:id/subcategories', async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Subcategory name required' });
    }

    const category = await Category.findById(id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });

    const exists = category.subcategories.some(s => s.name.toLowerCase() === String(name).trim().toLowerCase());
    if (exists) {
      return res.status(400).json({ success: false, message: 'Subcategory already exists' });
    }

    category.subcategories.push({ name: String(name).trim() });
    await category.save();

    res.status(201).json({ success: true, message: 'Subcategory added', data: category });
  } catch (err) {
    console.error('Error adding subcategory:', err);
    res.status(500).json({ success: false, message: 'Error adding subcategory', error: err.message });
  }
});

/**
 * DELETE /api/categories/:catId/subcategories/:subId
 */
router.delete('/:catId/subcategories/:subId', async (req, res) => {
  try {
    const { catId, subId } = req.params;
    const category = await Category.findById(catId);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });

    const beforeCount = category.subcategories.length;
    category.subcategories = category.subcategories.filter(s => String(s._id) !== String(subId));

    if (category.subcategories.length === beforeCount) {
      return res.status(404).json({ success: false, message: 'Subcategory not found' });
    }

    await category.save();
    res.json({ success: true, message: 'Subcategory removed', data: category });
  } catch (err) {
    console.error('Error deleting subcategory:', err);
    res.status(500).json({ success: false, message: 'Error deleting subcategory', error: err.message });
  }
});

module.exports = router;
