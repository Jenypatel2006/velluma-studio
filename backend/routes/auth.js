const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'velluma-secret-2026-enterprise-key';

// Mock/in-memory user profile for zero-config offline & local dev
let currentUser = {
  id: 'user-001',
  email: 'alex.creator@aetheria.studio',
  full_name: 'Alex Rivera (Senior Product Architect)',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  auth_provider: 'email',
  active_theme: 'sakura',
  cloud_backup_provider: 'gdrive',
  auto_save_interval: 10,
  writing_streak_days: 14,
  last_active_date: '2026-07-19'
};

router.post('/login', (req, res) => {
  const { email, password, auth_provider } = req.body;
  
  if (auth_provider === 'guest' || !email) {
    currentUser.auth_provider = 'guest';
    currentUser.full_name = 'Guest Architect';
    currentUser.email = 'guest@velluma.local';
  } else {
    currentUser.email = email;
    currentUser.auth_provider = auth_provider || 'email';
  }

  const token = jwt.sign({ id: currentUser.id, email: currentUser.email }, JWT_SECRET, { expiresIn: '7d' });
  
  res.json({
    success: true,
    token,
    profile: currentUser
  });
});

router.get('/profile', (req, res) => {
  res.json({
    success: true,
    profile: currentUser
  });
});

router.put('/profile', (req, res) => {
  const updates = req.body;
  currentUser = { ...currentUser, ...updates };
  res.json({
    success: true,
    profile: currentUser
  });
});

module.exports = router;
