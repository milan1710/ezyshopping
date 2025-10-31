// server/routes/uploadRoutes.js
const express = require('express');
const path = require('path');
const upload = require('../middleware/upload');
const router = express.Router();

/**
 * POST /api/upload/images
 * Field name: 'files' (multiple)
 * Returns: { message: 'Uploaded successfully', urls: ['/uploads/filename.jpg', ...] }
 */
router.post('/images', upload.array('files'), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const urls = req.files.map(f => `/uploads/${f.filename}`);

    // Optionally return absolute URLs:
    // const base = req.protocol + '://' + req.get('host');
    // const urls = req.files.map(f => base + `/uploads/${f.filename}`);

    return res.json({ message: 'Uploaded successfully', urls });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ message: 'Upload failed', error: err.message });
  }
});

module.exports = router;
