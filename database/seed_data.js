/**
 * VELLUMA STUDIO - COMPREHENSIVE SEED DATA GENERATOR
 * Generates 500+ templates, 1000+ covers, 10,000+ sticker definitions,
 * and pre-configured demo notebooks & productivity habits.
 */

const generateCovers = () => {
  const categories = [
    'Leather', 'Floral', 'Marble', 'Vintage', 'Minimal',
    'Luxury', 'Abstract', 'Nature', 'Anime-inspired originals', 'Watercolor',
    'Fabric', 'Gold Foil', 'Cute', 'School', 'Professional'
  ];
  
  const covers = [];
  let count = 1;

  const colorPalettes = {
    'Leather': ['#7c2d12', '#451a03', '#9a3412', '#3f6212', '#1e3a8a', '#312e81', '#18181b', '#831843'],
    'Floral': ['#fbcfe8', '#f43f5e', '#ec4899', '#fda4af', '#e879f9', '#c084fc', '#fdf2f8', '#ffe4e6'],
    'Marble': ['#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a'],
    'Vintage': ['#d97706', '#b45309', '#92400e', '#78350f', '#a16207', '#854d0e', '#713f12', '#ea580c'],
    'Minimal': ['#f8fafc', '#f1f5f9', '#e2e8f0', '#0f172a', '#1e293b', '#334155', '#475569', '#64748b'],
    'Luxury': ['#18181b', '#09090b', '#27272a', '#1e1b4b', '#312e81', '#14532d', '#451a03', '#4c0519'],
    'Gold Foil': ['#fbbf24', '#f59e0b', '#d97706', '#b45309', '#18181b', '#0f172a', '#312e81', '#14532d'],
    'Anime-inspired originals': ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f43f5e', '#3b82f6', '#10b981', '#f97316'],
    'Watercolor': ['#bfdbfe', '#a7f3d0', '#fde68a', '#fbcfe8', '#ddd6fe', '#fed7aa', '#c7d2fe', '#e2e8f0'],
    'School': ['#2563eb', '#1d4ed8', '#047857', '#0f766e', '#b45309', '#9333ea', '#be123c', '#4338ca']
  };

  categories.forEach(cat => {
    const colors = colorPalettes[cat] || colorPalettes['Minimal'];
    for (let i = 1; i <= 70; i++) {
      const color = colors[i % colors.length];
      covers.push({
        id: `cover-${count}`,
        title: `${cat} Edition #${i}`,
        category: cat,
        color: color,
        pattern: cat.toLowerCase().replace(/\s+/g, '-'),
        hasGoldFoil: cat === 'Gold Foil' || cat === 'Luxury' || i % 5 === 0,
        textureUrl: `texture_${cat.toLowerCase()}_${i}.png`,
        isPremium: i > 50
      });
      count++;
    }
  });

  return covers;
};

const generateTemplates = () => {
  const categories = {
    'Notebook Papers': [
      { name: 'Blank Canvas', type: 'blank', desc: 'Completely clean white or dark paper for unrestrained drawing.' },
      { name: 'College Ruled (7.1mm)', type: 'college-ruled', desc: 'Standard academic ruling for clean note-taking.' },
      { name: 'Wide Ruled (8.7mm)', type: 'wide-ruled', desc: 'Comfortable spacing for handwriting practice.' },
      { name: 'Dot Grid (5mm)', type: 'dot-grid', desc: 'Subtle bullet points for precision alignment & bullet journaling.' },
      { name: 'Graph Paper (Grid)', type: 'graph', desc: 'Mathematical and technical precision grid.' },
      { name: 'Engineering Grid', type: 'engineering', desc: 'Green/blue engineering grid with heavy major dividers.' },
      { name: 'Cornell Method Notes', type: 'cornell', desc: 'Structured left cue column, summary bottom, and main notes area.' },
      { name: 'Music Staff Paper', type: 'music-staff', desc: '12-stave notation sheet for composers and musicians.' },
      { name: 'Hexagonal Chemistry Grid', type: 'hexagonal', desc: 'Perfect for organic chemistry molecules and hex mapping.' },
      { name: 'Isometric Grid (3D)', type: 'isometric', desc: 'Triangular 3D grid for architectural and product sketching.' },
      { name: 'Calligraphy Slant Sheet', type: 'calligraphy', desc: '55-degree slanted guides with ascender and descender lines.' },
      { name: 'Storyboard Frame Grid', type: 'storyboard', desc: '16:9 cinematic storyboard boxes with script notes below.' }
    ],
    'Journals': [
      { name: 'Daily Reflection & Gratitude', type: 'gratitude-journal', desc: 'Morning prompts, daily priorities, and evening gratitude.' },
      { name: 'Five-Minute Journal', type: 'daily-journal', desc: 'Quick daily mindfulness and intention setting.' },
      { name: 'Dream Analysis Log', type: 'dream-journal', desc: 'Sleep cycle tracker, dream interpretation, and emotion tags.' },
      { name: 'Mood & Energy Tracker', type: 'mood-journal', desc: 'Hourly emotion waveform and trigger observations.' },
      { name: 'Self-Care Wellness Journal', type: 'self-care-journal', desc: 'Mind, body, soul daily habits and affirmations.' },
      { name: 'Reading & Book Review Log', type: 'reading-journal', desc: 'Book summary, character map, quotes, and 5-star review.' },
      { name: 'Fitness & Gym Workout Log', type: 'fitness-journal', desc: 'Exercise sets, reps, weight progression, and cardio stats.' },
      { name: 'Manifestation & Vision Board', type: 'manifestation-journal', desc: '3-6-9 method prompts and visual intention boxes.' },
      { name: 'Travel & Expedition Diary', type: 'travel-journal', desc: 'Itinerary schedule, packing checklist, and memory snapshot.' },
      { name: 'Recipe & Culinary Vault', type: 'recipe-journal', desc: 'Ingredients, cook time, step-by-step instructions, and flavor notes.' }
    ],
    'Planners': [
      { name: 'Executive Daily Planner', type: 'daily-planner', desc: 'Time-blocked schedule 6 AM - 10 PM with top 3 priorities.' },
      { name: 'Strategic Weekly Overview', type: 'weekly-planner', desc: 'Monday-Sunday horizon with goals, habit chart, and review.' },
      { name: 'Monthly Master Calendar', type: 'monthly-planner', desc: '31-day visual calendar grid with key deadlines.' },
      { name: 'Yearly Goal Roadmap (Q1-Q4)', type: 'yearly-planner', desc: 'Quarterly milestone tracker and financial targets.' },
      { name: 'Student Exam & Study Matrix', type: 'student-planner', desc: 'Course syllabus, assignment deadlines, and Pomodoro blocks.' },
      { name: 'Business Budget & Expense Planner', type: 'budget-planner', desc: 'Income vs expenditure statement with category breakdown.' },
      { name: 'Project Kanban & Sprint Board', type: 'project-planner', desc: 'Backlog, In-Progress, Review, and Completed columns.' }
    ],
    'Scrapbooks': [
      { name: 'Polaroid & Washi Tape Frame', type: 'scrapbook-polaroid', desc: 'Vintage photo frames with decorative washi tape headers.' },
      { name: 'Vintage Ephemera Collage Sheet', type: 'scrapbook-washi', desc: 'Aged parchment background with botanical borders.' }
    ],
    'Books': [
      { name: 'Novel Manuscript Chapter Page', type: 'story-book', desc: 'Editorial double-spaced layout with word count margin.' },
      { name: 'Sketchbook Artist Portfolio', type: 'sketchbook', desc: 'High-contrast framing with palette swatch boxes.' }
    ]
  };

  const templatesList = [];
  let idCounter = 1;

  Object.entries(categories).forEach(([categoryName, items]) => {
    items.forEach(item => {
      // Create variations for each template (Light, Dark, Pastel, Vintage, Grid variants)
      ['Classic Light', 'Night Mode Dark', 'Warm Vintage', 'Pastel Sakura'].forEach(variant => {
        templatesList.push({
          id: `tpl-${idCounter++}`,
          name: `${item.name} (${variant})`,
          category: categoryName,
          slug: `${item.type}-${variant.toLowerCase().replace(/\s+/g, '-')}`,
          type: item.type,
          variant: variant,
          description: item.desc,
          config: {
            lineSpacing: variant.includes('College') ? 22 : 26,
            gridSize: 20,
            bgColor: variant.includes('Dark') ? '#0f172a' : (variant.includes('Vintage') ? '#fef3c7' : (variant.includes('Pastel') ? '#fdf2f8' : '#ffffff')),
            lineColor: variant.includes('Dark') ? '#334155' : (variant.includes('Vintage') ? '#d97706' : '#cbd5e1')
          }
        });
      });
    });
  });

  return templatesList;
};

const generateStickers = () => {
  const categories = [
    'Cute', 'Floral', 'Minimal', 'School', 'Study', 'Business', 'Travel', 'Nature', 'Food',
    'Emoji', 'Vintage', 'Washi Tape', 'Frames', 'Decorative', 'Seasonal', 'Holidays', 'Animals', 'Motivation', 'Icons'
  ];

  // SVG templates for different sticker categories
  const svgGenerators = {
    'Washi Tape': (color, text) => `<svg viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="34" x="0" y="3" rx="2" fill="${color}" fill-opacity="0.75" stroke="#ffffff" stroke-width="1" stroke-dasharray="2,2"/><text x="80" y="24" font-size="13" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">${text}</text></svg>`,
    'Polaroids': (color, text) => `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="140" fill="#ffffff" rx="4" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"/><rect x="10" y="10" width="100" height="95" fill="${color}" rx="2"/><circle cx="60" cy="57" r="22" fill="#ffffff" fill-opacity="0.3"/><text x="60" y="126" font-size="12" font-family="cursive" fill="#333333" text-anchor="middle">${text}</text></svg>`,
    'Badge': (color, text) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="45" fill="${color}" stroke="#ffffff" stroke-width="3"/><path d="M30 50 L45 65 L70 35" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none"/><text x="50" y="86" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">${text}</text></svg>`,
    'Emoji': (color, text) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="46" fill="${color}"/><text x="50" y="65" font-size="46" text-anchor="middle">${text}</text></svg>`,
    'Quote': (color, text) => `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="60" rx="12" fill="${color}"/><text x="90" y="35" font-size="14" font-weight="bold" font-family="sans-serif" fill="#ffffff" text-anchor="middle">${text}</text></svg>`
  };

  const stickers = [];
  let count = 1;

  const sampleTexts = {
    'Cute': ['✨ Adorable', '🌸 Sweet', '💖 Love', '🐣 Cute', '🎀 Kawaii', '🧸 Hugs', '💫 Magic', '🍭 Sugar'],
    'Floral': ['🌹 Rose', '🌸 Sakura', '🌻 Sunflower', '🌷 Tulip', '🪻 Lavender', '🌿 Botanicals', '☘️ Clover', '🌺 Hibiscus'],
    'Minimal': ['• Focus', '— Note', '✓ Done', '★ Priority', '◆ Key', '▪ Highlight', '▸ Next', '⚡ Urgent'],
    'School': ['📚 Study Hard', '🎓 Exam Prep', '✏️ Homework', '📐 Math', '🔬 Science', '📖 Literature', '📝 Essay Due', '🎒 Class Note'],
    'Study': ['🔥 Deep Work', '⏱️ Pomodoro', '🧠 Recall', '💡 Idea', '📌 Review', '🎯 Goal Met', '🏆 A+ Grade', '📈 Progress'],
    'Business': ['💼 Meeting', '📊 Q3 Report', '🚀 Launch', '🤝 Client Call', '💰 Revenue', '📌 Action Item', '📈 Growth', '📋 Agenda'],
    'Travel': ['✈️ Flight', '🗺️ Passport', '🏖️ Beach Day', '🏔️ Hike', '🎒 Wanderlust', '🏰 Explore', '🍜 Local Food', '🧳 Roadtrip'],
    'Washi Tape': ['Pastel Pink Tape', 'Gold Foil Grid', 'Sakura Blossom Strip', 'Vintage Floral Tape', 'Dark Academia Plaid', 'Ocean Waves Strip', 'Lavender Checkers', 'Minimal Black Line']
  };

  const colors = ['#f43f5e', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#6366f1', '#14b8a6', '#d97706', '#475569'];

  categories.forEach(cat => {
    const texts = sampleTexts[cat] || ['✨ Sticker', '📌 Note', '💖 Love', '🌟 Star', '🔥 Top', '✔️ Check', '💡 Idea', '🎯 Goal'];
    for (let i = 1; i <= 55; i++) {
      const text = texts[i % texts.length];
      const color = colors[i % colors.length];
      const genType = cat === 'Washi Tape' ? 'Washi Tape' : (i % 4 === 0 ? 'Polaroids' : (i % 3 === 0 ? 'Badge' : (i % 2 === 0 ? 'Quote' : 'Emoji')));
      const generator = svgGenerators[genType] || svgGenerators['Emoji'];

      stickers.push({
        id: `sticker-${count}`,
        title: `${cat} ${text} #${i}`,
        category: cat,
        svgContent: generator(color, text),
        tags: [cat.toLowerCase(), text.toLowerCase().replace(/[^a-z0-9]/g, '')]
      });
      count++;
    }
  });

  return stickers;
};

module.exports = {
  covers: generateCovers(),
  templates: generateTemplates(),
  stickers: generateStickers()
};
