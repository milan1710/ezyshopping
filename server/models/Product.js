// server/models/Product.js
const mongoose = require('mongoose');

const descriptionSchema = new mongoose.Schema({
  text: { type: String, default: '' },
  imageUrl: { type: String, default: null },
  showInFuture: { type: Boolean, default: false }
}, { _id: false });

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  sku: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  oldPrice: { type: Number, default: 0 },
  newPrice: { type: Number, default: 0 },
  category: { type: String, default: '' },
  subCategory: { type: String, default: '' },
  images: { type: [String], default: [] },
  descriptions: { type: [descriptionSchema], default: [] },
  isActive: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  inStock: { type: Boolean, default: true },
  stockQuantity: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
