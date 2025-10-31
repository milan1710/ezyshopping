// server/controllers/productController.js
const mongoose = require('mongoose');
const Product = require('../models/Product');

/**
 * GET /api/products
 */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.json({ data: products });
  } catch (err) {
    console.error('Get products error:', err);
    return res.status(500).json({ message: 'Failed to fetch products' });
  }
};

/**
 * GET /api/products/:id
 */
exports.getProductById = async (req, res) => {
  try {
    const id = req.params.id;

    // Validate ObjectId to avoid CastError
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json({ data: product });
  } catch (err) {
    console.error('Get product by ID error:', err);
    return res.status(500).json({ message: 'Failed to fetch product' });
  }
};

/**
 * POST /api/products
 */
exports.createProduct = async (req, res) => {
  try {
    console.log('createProduct body:', req.body);
    const {
      title, sku, rating, oldPrice, newPrice,
      category, subCategory, isActive, featured,
      inStock, stockQuantity, descriptions, images
    } = req.body;

    const product = new Product({
      title,
      sku,
      rating,
      oldPrice,
      newPrice,
      category,
      subCategory,
      isActive,
      featured,
      inStock,
      stockQuantity,
      descriptions: Array.isArray(descriptions) ? descriptions : [],
      images: Array.isArray(images) ? images : []
    });

    await product.save();
    return res.status(201).json({ message: 'Product created', data: product });
  } catch (err) {
    console.error('Create product error:', err);
    return res.status(500).json({ message: 'Failed to create product', error: err.message });
  }
};

/**
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    console.log('updateProduct body:', req.body);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    const update = {};
    const allowed = [
      'title','sku','rating','oldPrice','newPrice','category','subCategory',
      'isActive','featured','inStock','stockQuantity','descriptions','images'
    ];

    allowed.forEach(k => {
      if (typeof req.body[k] !== 'undefined') update[k] = req.body[k];
    });

    const updated = await Product.findByIdAndUpdate(id, update, { new: true });
    if (!updated) return res.status(404).json({ message: 'Product not found' });

    return res.json({ message: 'Product updated', data: updated });
  } catch (err) {
    console.error('Update product error:', err);
    return res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
};

/**
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });

    return res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error('Delete product error:', err);
    return res.status(500).json({ message: 'Failed to delete product' });
  }
};
