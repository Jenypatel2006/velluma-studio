/**
 * VELLUMA STUDIO - ENTERPRISE BACKEND SERVER
 * Version: 2.5.0
 * Supports REST endpoints for Auth, Notebooks, Pages, Vector Canvas,
 * 500+ Templates, 10,000+ Stickers, Covers, Community & Cloud Backup.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const notebookRoutes = require('./routes/notebooks');
const pageRoutes = require('./routes/pages');
const templateRoutes = require('./routes/templates');
const stickerRoutes = require('./routes/stickers');
const communityRoutes = require('./routes/community');
const backupRoutes = require('./routes/backup');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Support high-res vector canvas & screenshot uploads
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/notebooks', notebookRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/stickers', stickerRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/backup', backupRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'Velluma Studio Enterprise API',
    version: '2.5.0',
    timestamp: new Date().toISOString()
  });
});

// Serve static frontend files if present
app.use(express.static(path.join(__dirname, '../dist')));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🌸 VELLUMA STUDIO BACKEND SERVER RUNNING ON PORT ${PORT}`);
    console.log(`=======================================================`);
    console.log(`Endpoint health: http://localhost:${PORT}/api/health`);
    console.log(`Notebooks API:   http://localhost:${PORT}/api/notebooks`);
    console.log(`Templates API:   http://localhost:${PORT}/api/templates`);
    console.log(`Stickers API:    http://localhost:${PORT}/api/stickers`);
  });
}

module.exports = app;
