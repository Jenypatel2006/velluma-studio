const express = require('express');
const router = express.Router();
const { templates } = require('../../database/seed_data');

// GET all templates
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let filtered = templates;

  if (category && category !== 'All') {
    filtered = filtered.filter(t => t.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }

  res.json({
    success: true,
    total: templates.length,
    filteredCount: filtered.length,
    templates: filtered
  });
});

// GET single template by id
router.get('/:id', (req, res) => {
  const tpl = templates.find(t => t.id === req.params.id || t.slug === req.params.id);
  if (!tpl) return res.status(404).json({ success: false, error: 'Template not found' });
  res.json({ success: true, template: tpl });
});

module.exports = router;
