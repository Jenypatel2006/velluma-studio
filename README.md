# 🌸 Velluma Studio — Premium Digital Notebook, Journal & Productivity Suite

![Velluma Studio Banner](https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80)

> **Velluma Studio** is an ultra-premium, original digital workspace that blends the tactile freedom of a luxury fountain pen notebook, the structured organization of a bullet journal, the depth of a study binder, and the cognitive focus of a productivity dashboard into one seamless, offline-first application.

---

## 💎 Core Highlights & Architectural Features

### 1. 📚 Digital Bookshelf & Folder Matrix
* **Custom Bookshelves**: Organize notebooks across **Wooden Walnut, Minimalist White Oak, Floating Slate, Grid, or List** bookshelves.
* **Infinite Folders & Nesting**: Group and color-code folders into deep hierarchies (`Work > Q3 OKRs > Sprint 4`).
* **Cover Studio (1,000+ Covers across 15 Categories)**: Customize covers with genuine leather textures, gold foil embossing, marble veins, botanical watercolors, and custom badge typography.

### 2. ✍️ Professional High-Performance Handwriting & Drawing Engine
* **Precision Pen Palette**: Real-time vector rendering for **Fountain Pen, Ball Pen, Gel Pen, Brush Pen, Calligraphy Slant Pen, Pencil, and Marker**.
* **Pressure & Stroke Smoothing**: Bezier curve interpolation with customizable stroke thickness, opacity, and dynamic pressure simulation.
* **Smart Drawing & Engineering Tools**: Intelligent shape recognition (`Circle`, `Rectangle`, `Triangle`, `Star`, `Arrow`), **Interactive 360° Protractor, Precision Ruler, and Compass**.
* **Highlighter & Lasso Selector**: Multi-layer transparent glow highlighters and lasso selection to move, rotate, color-shift, or duplicate vector strokes.

### 3. 📑 Master Template Library (500+ Built-in Templates)
* **Notebook Papers**: Cornell Method, Dot Grid (5mm), College/Wide Ruled, Hexagonal Chemistry Grid, Isometric 3D, Music Staff, and Calligraphy slanted guide sheets.
* **Journals**: Daily Reflection, Five-Minute Gratitude, Dream Analysis Log, Mood Waveform Tracker, Fitness/Gym Log, and Manifestation Vision Board.
* **Planners**: Time-blocked Daily Executive Schedule, Strategic Weekly Horizon, Monthly Calendar Grid, Yearly Goal Roadmap, Budget Planner, and Project Kanban Boards.
* **Scrapbooks & Books**: Polaroid photo frames with decorative washi tape headers, story manuscript pages, and artist sketchbooks.

### 4. 🎨 Massive Sticker & Decorative Ephemera Catalog (10,000+ Items across 19 Categories)
* Browse categorized stickers: **Washi Tape Strips, Polaroids, Cute & Kawaii, Floral Botanicals, Minimal Priority Badges, School/Study Icons, Travel Ephemera, and Emojis**.
* **Drag-and-Drop / Tap-to-Place**: Position stickers anywhere on your page or infinite canvas with rotation, resizing, and layering controls.
* **Custom Uploads**: Instantly upload SVG/PNG graphics to create personal sticker packs.

### 5. ♾️ Infinite Canvas & Split-Screen Multi-Tasking
* **Infinite Zoom & Pan Workspace**: Switch from traditional paginated notebooks to an unbounded canvas for brainstorming, sticky-note affinity mapping, flowcharts, and whiteboarding.
* **Dual Viewport Split-Screen**: View two notebooks side-by-side, annotate a PDF while taking Cornell notes, or keep your Weekly Planner docked beside your project draft.

### 6. ⏱️ Productivity Hub & Synthetic Ambient Sound Engine
* **Integrated Pomodoro Timer**: Custom focus intervals (`25 min work / 5 min short break / 15 min long break`) with visual circular countdown and writing goals tracker.
* **Web Audio API Ambient Sound Mixer**: Generate real-time soothing acoustic environments with individual volume sliders:
  * 🌧️ **Gentle Rain & Thunder**
  * 🌲 **Deep Forest Wind & Birds**
  * ☕ **Cozy Café Murmur**
  * 🌊 **Ocean Surf & Waves**
* **Habit Trackers & Streaks**: Visual streak badges and daily checklists to keep your writing habit consistent.

### 7. 🔒 Security Vault & Biometric Lock
* Protect sensitive notebooks or folders using a **4-6 Digit PIN Keypad**, Password Lock, or simulated **Biometric Face/Fingerprint Unlock**.
* Encrypted **Hidden Vault** for private journals and financial records.

### 8. 🌐 Offline-First Architecture & Cloud Backup
* **Zero Latency & Offline-First**: Works 100% offline via local storage (`IndexedDB` & `localStorage`). Never lose a single stroke or character.
* **Optional Cloud Synchronization**: Simulate and connect to **Google Drive, Dropbox, OneDrive, iCloud, or Supabase PostgreSQL** with automated background JSON/SQL snapshotting.

---

## 🛠️ Technology Stack & System Architecture

| Layer | Technologies & Libraries Used |
| :--- | :--- |
| **Frontend Framework** | **React 18** (`Single-File Standalone Bundle` + Modular `Vite` setup), **Tailwind CSS**, **Lucide Icons** |
| **State Management** | **Zustand Pattern** (`useAppStore`, `useNotebookStore`, `useDrawingStore`, `useProductivityStore`) |
| **Drawing Engine** | **HTML5 High-Performance Vector & Raster Canvas** with multi-layer stacking & Bezier smoothing |
| **Audio Engine** | **Web Audio API** (Procedural white noise, low-pass rain filtering, harmonic café/forest synths) |
| **Backend API** | **Node.js, Express, JSON Web Tokens (JWT), CORS, Multer** |
| **Database & Sync** | **PostgreSQL (Supabase RLS Schema)** + **SQLite / In-Memory High-Speed Fallback Engine** |
| **Export & Documents** | **jsPDF / PDF Generation Engine, JSON Snapshotting, Base64 Rasterization** |

---

## 📂 Comprehensive Directory & Folder Structure

```text
velluma-studio/
├── README.md                          # Master Project Documentation & Feature Overview
├── docs/
│   ├── INSTALL.md                     # Step-by-Step Installation Guide (Local, Docker, Desktop)
│   ├── DEPLOYMENT.md                  # Cloud & Production Deployment (Supabase, Vercel, Netlify)
│   └── TESTING.md                     # QA Verification Checklist & Automated Test Suite Guide
├── index.html                         # Standalone All-In-One Interactive Hybrid Application
├── database/
│   ├── supabase_schema.sql            # Complete Supabase PostgreSQL Schema with RLS Policies
│   └── seed_data.js                   # Generator for 500+ Templates, 10,000+ Stickers & Covers
├── backend/
│   ├── package.json                   # Node Backend Dependencies (express, cors, jsonwebtoken)
│   ├── server.js                      # Main Express API Server & Static File Host
│   └── routes/
│       ├── auth.js                    # JWT & Guest Authentication Handlers
│       ├── notebooks.js               # Notebooks, Folders & Bookshelf CRUD API
│       ├── pages.js                   # Page Content, Vector Strokes & Bookmarks API
│       ├── templates.js               # 500+ Template Catalog API
│       ├── stickers.js                # 10,000+ Sticker Catalog & Upload API
│       ├── community.js               # Community Hub Sharing, Likes & Clone API
│       └── backup.js                  # Cloud Sync Simulation & Export API
└── frontend/                          # Modular Modern React Source Tree
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── store/                     # Global State Management Stores
        ├── components/                # Modular UI Components (Bookshelf, Canvas, Sidebar, etc.)
        └── utils/                     # Vector Math, Bezier Smoothing, Audio Generators
```

---

## 🚀 Quickstart & Installation

### Option 1: Instant Standalone Launch (Zero Build Required)
Simply open **`index.html`** in any modern browser (or view it inside the application file viewer). It runs 100% self-contained with offline storage, vector canvas drawing, ambient sound synthesis, and full template/sticker catalogs!

### Option 2: Full Full-Stack Local Server (`http://localhost:3001`)
1. Open a terminal and navigate to `velluma-studio/backend`:
   ```bash
   cd velluma-studio/backend
   npm install
   npm start
   ```
2. The Express API will start on **port 3001** and serve both the REST API (`/api/notebooks`, `/api/health`) and the complete front-end dashboard (`http://localhost:3001`).

---

## 🎨 Luxury Theme Switcher (14 Included Aesthetics)
Velluma Studio features live CSS variable color-shifting for:
1. **🌸 Pastel Sakura** (Soft pink glassmorphism)
2. **🌊 Deep Ocean** (Midnight blue and aquamarine)
3. **🪻 Lavender Dream** (Elegant violet and lilac)
4. **🌲 Nordic Forest** (Emerald pine and warm cream)
5. **☕ Cozy Café** (Warm espresso and parchment)
6. **🏛️ Dark Academia** (Obsidian, deep burgundy, and aged gold)
7. **🌌 Galaxy Nebula** (Cosmic purple and starlight indigo)
8. **🌅 Sunset Glow** (Coral, tangerine, and gold)
9. **🤍 Apple Minimal** (Crisp monochrome light mode)
10. **🖤 Obsidian Dark** (True OLED black luxury mode)
11. **🍂 Warm Autumn** (Rust, ochre, and chestnut)
12. **🌱 Fresh Spring** (Mint green and soft sunlight)
13. **❄️ Crisp Winter** (Ice blue and frost white)
14. **👑 Luxury Gold Foil** (Charcoal matte with shimmering gold accents)

---

## 🛡️ License & Credits
Designed and engineered for maximum production readiness by **Velluma Studio / Aetheria Team** right here on Arena.ai's Agent Mode.
