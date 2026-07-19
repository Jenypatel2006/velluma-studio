const express = require('express');
const router = express.Router();

let communityPosts = [
  {
    id: 'post-1',
    authorName: 'Elena Rostova (Lead UX Designer)',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
    title: 'Dark Academia Gothic Study System',
    description: 'Complete 30-page Cornell note template with dark parchment background & gold foil headers.',
    itemType: 'template',
    rating: 4.9,
    likesCount: 1420,
    downloadsCount: 890,
    created_at: '2026-07-16T12:00:00Z',
    previewBadge: '🏛️ Dark Academia Pro'
  },
  {
    id: 'post-2',
    authorName: 'Kenji Sato (Illustrator & Architect)',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    title: 'Sakura Blossom Washi Tape & Sticker Pack',
    description: 'Over 45 hand-illustrated floral tape strips and cute Tokyo botanical stickers.',
    itemType: 'sticker-pack',
    rating: 5.0,
    likesCount: 3210,
    downloadsCount: 2450,
    created_at: '2026-07-18T09:15:00Z',
    previewBadge: '🌸 Sakura Pack #1'
  },
  {
    id: 'post-3',
    authorName: 'Aria Chen (Productivity Coach)',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    title: '365-Day Ultimate Habit Tracker & Goal Matrix',
    description: 'Includes water intake, sleep cycles, fitness milestones, and financial net-worth chart.',
    itemType: 'template',
    rating: 4.8,
    likesCount: 980,
    downloadsCount: 670,
    created_at: '2026-07-14T18:40:00Z',
    previewBadge: '🎯 Ultimate Habits'
  }
];

router.get('/', (req, res) => {
  res.json({ success: true, posts: communityPosts });
});

router.post('/share', (req, res) => {
  const newPost = {
    id: `post-${Date.now()}`,
    authorName: req.body.authorName || 'Alex Rivera',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    title: req.body.title || 'My Shared Creation',
    description: req.body.description || 'Custom crafted layout for maximum productivity.',
    itemType: req.body.itemType || 'template',
    rating: 5.0,
    likesCount: 1,
    downloadsCount: 1,
    created_at: new Date().toISOString(),
    previewBadge: `✨ ${req.body.title || 'Shared Item'}`
  };
  communityPosts.unshift(newPost);
  res.json({ success: true, post: newPost });
});

router.post('/:id/like', (req, res) => {
  const post = communityPosts.find(p => p.id === req.params.id);
  if (post) post.likesCount += 1;
  res.json({ success: true, post });
});

module.exports = router;
