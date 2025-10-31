// server/controllers/orderController.js
const Order = require('../models/Order'); // ensure model exists at this path

// GET /api/orders  -> list all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    return res.json(orders);
  } catch (err) {
    console.error('getOrders error:', err);
    return res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

// GET /api/orders/:id -> single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).lean();
    if (!order) return res.status(404).json({ message: 'Order not found' });
    return res.json(order);
  } catch (err) {
    console.error('getOrderById error:', err);
    return res.status(500).json({ message: 'Failed to fetch order' });
  }
};

// POST /api/orders (create)
exports.createOrder = async (req, res) => {
  try {
    const payload = req.body || {};
    if (!payload.status) payload.status = 'new';
    const order = new Order(payload);
    await order.save();
    return res.status(201).json(order);
  } catch (err) {
    console.error('createOrder error:', err);
    return res.status(500).json({ message: 'Failed to create order' });
  }
};

// PUT /api/orders/:id -> update partial
exports.updateOrder = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).lean();
    if (!updated) return res.status(404).json({ message: 'Order not found' });
    return res.json(updated);
  } catch (err) {
    console.error('updateOrder error:', err);
    return res.status(500).json({ message: 'Failed to update order' });
  }
};

// DELETE /api/orders/:id
exports.deleteOrder = async (req, res) => {
  try {
    const removed = await Order.findByIdAndDelete(req.params.id).lean();
    if (!removed) return res.status(404).json({ message: 'Order not found' });
    return res.json({ message: 'Order deleted' });
  } catch (err) {
    console.error('deleteOrder error:', err);
    return res.status(500).json({ message: 'Failed to delete order' });
  }
};
