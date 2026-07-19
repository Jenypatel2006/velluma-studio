const express = require('express');
const router = express.Router();
const { stickers } = require('../../database/seed_data');

// GET all stickers with search & category filtering
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let filtered = stickers;

  if (category && category !== 'All') {
    filtered = filtered.filter(s => s.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(s => s.title.toLowerCase().includes(q) || s.tags.some(tag => tag.includes(q)));
  }

  res.json({
    success: true,
    total: stickers.length,
    filteredCount: filtered.length,
    stickers: filtered
  });
});

// POST upload custom sticker
router.post('/upload', (req, res) => {
  const newSticker = {
    id: `sticker-custom-${Date.now()}`,
    title: req.body.title || 'Custom Sticker',
    category: req.body.category || 'Decorative',
    svgContent: req.body.svgContent || `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="45" fill="#6366f1"/><text x="50" y="60" font-size="30" text-anchor="middle" fill="#fff">✨</text></svg>`,
    tags: req.body.tags || ['custom', 'uploaded']
  };
  stickers.unshift(newSticker);
  res.json({ success: true, sticker: newSticker });
});

module.exports = router;
