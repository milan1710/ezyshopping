// server/models/Order.js
const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  phone: { type: String, default: '' },
  // add more contact fields if needed
}, { _id: false });

const ShippingAddressSchema = new mongoose.Schema({
  firstName: { type: String, default: '' },
  lastName: { type: String, default: '' },
  address: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  pincode: { type: String, default: '' }
}, { _id: false });

const ItemSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  subtotal: Number,
  shipping: Number,
  total: Number
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  contact: { type: ContactSchema, default: () => ({}) },
  shippingAddress: { type: ShippingAddressSchema, default: () => ({}) },
  paymentMethod: { type: String, default: 'COD' },
  items: { type: [ItemSchema], default: [] },
  subtotal: { type: Number, default: 0 },
  shipping: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  status: { type: String, default: 'new' }, // default new
  assignedStaff: { type: String, default: 'admin' }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
