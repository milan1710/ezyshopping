// server/controllers/publicOrderController.js
const Order = require('../models/Order');

// ✅ POST /api/public-orders
exports.createPublicOrder = async (req, res) => {
  try {
    const payload = req.body || {};
    if (!payload.status) payload.status = 'new';

    // Create new order
    const order = new Order(payload);
    await order.save();

    // Fetch fresh copy (to include _id and other generated fields)
    const fullOrder = await Order.findById(order._id).lean();

    console.log(`🛒 New public order created: ${fullOrder._id} (Phone: ${fullOrder.contact?.phone || "N/A"})`);

    // ✅ Return clean JSON directly to frontend
    return res.status(201).json(fullOrder);
  } catch (err) {
    console.error('createPublicOrder error:', err);
    return res.status(500).json({ message: 'Failed to create order' });
  }
};

// ✅ GET /api/public-orders/:id
exports.getPublicOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).lean();
    if (!order) return res.status(404).json({ message: 'Order not found' });
    return res.json(order);
  } catch (err) {
    console.error('getPublicOrderById error:', err);
    return res.status(500).json({ message: 'Failed to fetch order' });
  }
};
