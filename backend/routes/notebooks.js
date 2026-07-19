const express = require('express');
const router = express.Router();
const { covers } = require('../../database/seed_data');

// Initial state for notebooks & folders
let folders = [
  { id: 'folder-1', name: 'Work & Strategic Roadmap', color: '#3b82f6', icon: 'briefcase', is_favorite: true, parent_id: null },
  { id: 'folder-2', name: 'Creative Writing & Novels', color: '#ec4899', icon: 'book-open', is_favorite: true, parent_id: null },
  { id: 'folder-3', name: 'Academic Research & Cornell Notes', color: '#10b981', icon: 'graduation-cap', is_favorite: false, parent_id: null },
  { id: 'folder-4', name: 'Personal Reflections & Dreams', color: '#8b5cf6', icon: 'heart', is_favorite: true, parent_id: null },
  { id: 'folder-5', name: 'Chapter 1 Drafts (Nested)', color: '#f59e0b', icon: 'folder', is_favorite: false, parent_id: 'folder-2' }
];

let notebooks = [
  {
    id: 'notebook-1',
    title: '2026 Executive Strategic Planner',
    subtitle: 'Q3 Objectives, OKRs & Daily Execution',
    category: 'planner',
    folder_id: 'folder-1',
    cover_style: 'Leather Edition #1',
    cover_color: '#7c2d12',
    bookshelf_id: 'shelf-1',
    shelf_type: 'wooden',
    is_locked: false,
    is_favorite: true,
    page_count: 12,
    updated_at: '2026-07-19T10:15:00Z'
  },
  {
    id: 'notebook-2',
    title: 'The Silent Horizon — Sci-Fi Novel',
    subtitle: 'Worldbuilding, Character Arcs & Chapter Drafts',
    category: 'novel',
    folder_id: 'folder-2',
    cover_style: 'Anime-inspired originals Edition #1',
    cover_color: '#6366f1',
    bookshelf_id: 'shelf-1',
    shelf_type: 'wooden',
    is_locked: true,
    lock_pin: '1234',
    is_favorite: true,
    page_count: 34,
    updated_at: '2026-07-18T16:30:00Z'
  },
  {
    id: 'notebook-3',
    title: 'Quantum Computing & AI Neural Nets',
    subtitle: 'Stanford Lecture Notes & Cornell Summaries',
    category: 'study-notes',
    folder_id: 'folder-3',
    cover_style: 'School Edition #2',
    cover_color: '#1d4ed8',
    bookshelf_id: 'shelf-2',
    shelf_type: 'minimal',
    is_locked: false,
    is_favorite: false,
    page_count: 18,
    updated_at: '2026-07-17T09:20:00Z'
  },
  {
    id: 'notebook-4',
    title: 'Daily Gratitude & Mindfulness Log',
    subtitle: 'Morning Affirmations & Evening Reflections',
    category: 'journal',
    folder_id: 'folder-4',
    cover_style: 'Floral Edition #3',
    cover_color: '#ec4899',
    bookshelf_id: 'shelf-2',
    shelf_type: 'minimal',
    is_locked: false,
    is_favorite: true,
    page_count: 45,
    updated_at: '2026-07-19T08:00:00Z'
  },
  {
    id: 'notebook-5',
    title: 'Kyoto & Tokyo Travel Expedition',
    subtitle: 'Itinerary, Washi Tape Scrapbook & Polaroids',
    category: 'scrapbook',
    folder_id: 'folder-4',
    cover_style: 'Watercolor Edition #4',
    cover_color: '#fbcfe8',
    bookshelf_id: 'shelf-3',
    shelf_type: 'floating',
    is_locked: false,
    is_favorite: false,
    page_count: 8,
    updated_at: '2026-07-15T14:10:00Z'
  }
];

// GET all notebooks & folders
router.get('/', (req, res) => {
  res.json({
    success: true,
    folders,
    notebooks,
    coversCount: covers.length
  });
});

// GET covers catalog
router.get('/covers', (req, res) => {
  res.json({
    success: true,
    covers
  });
});

// POST create notebook
router.post('/', (req, res) => {
  const newNotebook = {
    id: `notebook-${Date.now()}`,
    title: req.body.title || 'Untitled Notebook',
    subtitle: req.body.subtitle || '',
    category: req.body.category || 'notebook',
    folder_id: req.body.folder_id || null,
    cover_style: req.body.cover_style || 'Leather Edition #1',
    cover_color: req.body.cover_color || '#7c2d12',
    bookshelf_id: req.body.bookshelf_id || 'shelf-1',
    shelf_type: req.body.shelf_type || 'wooden',
    is_locked: req.body.is_locked || false,
    lock_pin: req.body.lock_pin || null,
    is_favorite: req.body.is_favorite || false,
    page_count: 1,
    updated_at: new Date().toISOString()
  };

  notebooks.push(newNotebook);
  res.json({ success: true, notebook: newNotebook });
});

// PUT update notebook
router.put('/:id', (req, res) => {
  const index = notebooks.findIndex(n => n.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Notebook not found' });
  
  notebooks[index] = { ...notebooks[index], ...req.body, updated_at: new Date().toISOString() };
  res.json({ success: true, notebook: notebooks[index] });
});

// DELETE notebook
router.delete('/:id', (req, res) => {
  notebooks = notebooks.filter(n => n.id !== req.params.id);
  res.json({ success: true });
});

// POST create folder
router.post('/folders', (req, res) => {
  const newFolder = {
    id: `folder-${Date.now()}`,
    name: req.body.name || 'New Folder',
    color: req.body.color || '#8b5cf6',
    icon: req.body.icon || 'folder',
    parent_id: req.body.parent_id || null,
    is_favorite: false
  };
  folders.push(newFolder);
  res.json({ success: true, folder: newFolder });
});

module.exports = router;
