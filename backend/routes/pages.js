const express = require('express');
const router = express.Router();

// Initial state for pages across notebooks
let pages = [
  {
    id: 'page-101',
    notebook_id: 'notebook-1',
    page_number: 1,
    title: 'Q3 Product Vision & Core KPI Targets',
    template_type: 'daily-planner',
    template_config: { lineSpacing: 26, gridSize: 20, color: '#f8fafc' },
    vector_strokes: [
      {
        id: 'stroke-1',
        tool: 'fountain',
        color: '#1e3a8a',
        thickness: 3,
        opacity: 1,
        points: [{ x: 80, y: 120, pressure: 0.5 }, { x: 140, y: 118, pressure: 0.8 }, { x: 280, y: 125, pressure: 0.6 }]
      }
    ],
    stickers_elements: [
      { id: 'se-1', stickerId: 'sticker-5', title: 'Minimal Priority', x: 420, y: 90, width: 80, height: 80, rotation: -5 }
    ],
    text_blocks: [
      { id: 'tb-1', text: 'Target: Launch Velluma Studio 2.5 with 100% offline sync by July 25th.', x: 80, y: 180, fontSize: 18, color: '#0f172a' }
    ],
    is_bookmarked: true,
    tags: ['strategy', 'q3', 'okr']
  },
  {
    id: 'page-102',
    notebook_id: 'notebook-1',
    page_number: 2,
    title: 'Daily Action Checklist & Pomodoro Log',
    template_type: 'dot-grid',
    template_config: { lineSpacing: 24, gridSize: 20, color: '#ffffff' },
    vector_strokes: [],
    stickers_elements: [],
    text_blocks: [
      { id: 'tb-2', text: '[x] Complete Backend API routing\n[x] Build HTML5 Vector Drawing Engine\n[ ] Test all 14 luxury themes', x: 60, y: 100, fontSize: 16, color: '#1e293b' }
    ],
    is_bookmarked: false,
    tags: ['daily', 'execution']
  },
  {
    id: 'page-201',
    notebook_id: 'notebook-2',
    page_number: 1,
    title: 'Chapter 1: The Glass City Awakening',
    template_type: 'storyboard',
    template_config: { lineSpacing: 28, gridSize: 20, color: '#fef3c7' },
    vector_strokes: [],
    stickers_elements: [],
    text_blocks: [
      { id: 'tb-3', text: 'The sky above the orbital ring was the color of liquid sapphire...', x: 70, y: 300, fontSize: 18, color: '#451a03' }
    ],
    is_bookmarked: true,
    tags: ['novel', 'chapter1']
  }
];

// GET pages for a notebook
router.get('/notebook/:notebookId', (req, res) => {
  const notebookPages = pages
    .filter(p => p.notebook_id === req.params.notebookId)
    .sort((a, b) => a.page_number - b.page_number);
  res.json({ success: true, pages: notebookPages });
});

// GET single page details
router.get('/:pageId', (req, res) => {
  const page = pages.find(p => p.id === req.params.pageId);
  if (!page) return res.status(404).json({ success: false, error: 'Page not found' });
  res.json({ success: true, page });
});

// POST create new page
router.post('/notebook/:notebookId', (req, res) => {
  const notebookPages = pages.filter(p => p.notebook_id === req.params.notebookId);
  const nextNumber = notebookPages.length > 0 ? Math.max(...notebookPages.map(p => p.page_number)) + 1 : 1;

  const newPage = {
    id: `page-${Date.now()}`,
    notebook_id: req.params.notebookId,
    page_number: nextNumber,
    title: req.body.title || `Page ${nextNumber}`,
    template_type: req.body.template_type || 'college-ruled',
    template_config: req.body.template_config || { lineSpacing: 24, gridSize: 20, color: '#ffffff' },
    vector_strokes: [],
    stickers_elements: [],
    text_blocks: [],
    is_bookmarked: false,
    tags: req.body.tags || []
  };

  pages.push(newPage);
  res.json({ success: true, page: newPage });
});

// PUT update / auto-save page data
router.put('/:pageId', (req, res) => {
  const index = pages.findIndex(p => p.id === req.params.pageId);
  if (index === -1) return res.status(404).json({ success: false, error: 'Page not found' });

  pages[index] = { ...pages[index], ...req.body };
  res.json({ success: true, page: pages[index], autoSavedAt: new Date().toISOString() });
});

// DELETE page
router.delete('/:pageId', (req, res) => {
  pages = pages.filter(p => p.id !== req.params.pageId);
  res.json({ success: true });
});

module.exports = router;
