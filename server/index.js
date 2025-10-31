// server/index.js
const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const corsMiddleware = require('./middleware/cors');

// ROUTES
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const orderRoutes = require('./routes/orderRoutes'); // admin routes
const publicOrderRoutes = require('./routes/publicOrderRoutes'); // 🔥 new frontend-safe routes

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ====================
// 🔧 MIDDLEWARE SETUP
// ====================
app.use(corsMiddleware); // custom CORS middleware
app.use(express.json()); // parse JSON
app.use(express.urlencoded({ extended: true })); // parse form data

// Handle OPTIONS preflight for all routes (CORS)
app.options('*', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,PATCH,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-Requested-With');
  res.sendStatus(200);
});

// ====================
// 📂 STATIC FILES
// ====================
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ====================
// 🚀 ROUTES
// ====================
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/orders', orderRoutes); // 🔹 admin panel orders route (edit, delete, etc.)
app.use('/api/public-orders', publicOrderRoutes); // 🔥 new route for website checkout + thankyou

// Health check route
app.get('/', (req, res) => {
  res.send('✅ Ezy Shopping API is running...');
});

// ====================
// ⚙️ ERROR HANDLING
// ====================
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('🔥 Server error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

// ====================
// ▶️ START SERVER
// ====================
app.listen(PORT, () => {
  console.log(`🛍️ Server running on port ${PORT}`);
});
