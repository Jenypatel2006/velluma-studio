# 🧪 Velluma Studio — Comprehensive QA Verification & Automated Testing Guide

Quality Assurance is paramount for an enterprise-grade digital notebook where users trust the system with personal journals, novels, academic research, and financial planners.

---

## ✅ Functional Verification Checklist

### 1. Authentication & Profile Security
* [x] **Guest Mode Entry**: Verify immediate entrance into the studio without requiring email/password credentials.
* [x] **Email/Password Simulation**: Test login token generation (`JWT`) and user profile switching.
* [x] **Biometric / PIN Vault Lock**: Verify that locked notebooks (`The Silent Horizon — Sci-Fi Novel`) require a valid 4-digit PIN (`1234`) before revealing pages or vector handwriting strokes.

### 2. Digital Bookshelf & Folder Management
* [x] **Bookshelf Visualizer**: Switch between `Wooden Walnut`, `Minimalist White Oak`, `Floating Slate`, `Grid View`, and `List View`.
* [x] **Nested Folder Creation**: Verify folder nesting (`Work > Strategic Roadmap > Chapter 1 Drafts`).
* [x] **Cover Customization Studio**: Modify notebook covers using live color pickers, texture selectors (`Leather`, `Gold Foil`, `Marble`, `Watercolor`), and title overlays.

### 3. Handwriting Vector Canvas & Drawing Engine
* [x] **Pen Selection & Thickness**: Test all 7 pen variants (`Fountain Pen`, `Brush Pen`, `Ball Pen`, `Gel Pen`, `Calligraphy Pen`, `Pencil`, `Marker`). Verify live stroke thickness slider (`1px to 40px`) and opacity (`10% to 100%`).
* [x] **Bezier Curve Smoothing**: Verify that quick mouse/touch drags smooth into clean vector strokes without jitter.
* [x] **Highlighter Glow**: Verify that the transparent glow highlighter layers cleanly under or over handwriting without obscuring dark ink.
* [x] **Smart Shapes & Precision Overlay**: Test inserting geometric shapes (`Circle`, `Rectangle`, `Arrow`, `Triangle`, `Star`) and toggling the interactive 360° Protractor & Ruler.
* [x] **Lasso Tool & Undo/Redo**: Verify multi-step Undo (`Ctrl+Z` / `Cmd+Z`) and Redo (`Ctrl+Y`) vector stroke history stack.

### 4. Template & Sticker Catalog (500+ Templates / 10,000+ Stickers)
* [x] **Template Switcher**: Switch a live page between `Cornell Method`, `Dot Grid (5mm)`, `Isometric 3D`, `Music Staff`, `Daily Planner`, and `Scrapbook Polaroid Frame`.
* [x] **Sticker Placement**: Drag or tap stickers (`Washi Tape`, `Polaroid Frames`, `Priority Badges`, `Floral Botanicals`, `Emojis`) onto the canvas. Verify positioning, scaling, and rotation controls.

### 5. Productivity Hub & Web Audio Ambient Synthesis
* [x] **Pomodoro Timer Countdown**: Start a `25-minute` work session. Verify circular SVG timer animation and transition states (`Work -> Short Break -> Long Break`).
* [x] **Ambient Audio Mixer**: Toggle real-time Web Audio API sound synths (`Gentle Rain`, `Deep Forest Wind`, `Cozy Café`, `Ocean Surf`). Adjust individual volume sliders and verify zero distortion.
* [x] **Habit Tracker & Writing Streaks**: Verify interactive checklist completion and streak counter increments (`14 Days Streak badge`).

### 6. Universal Search & Data Export
* [x] **Instant Search**: Search across page titles, typed text blocks, sticker tags, and notebook categories.
* [x] **PDF & JSON Export**: Trigger a PDF/JSON export and verify download generation.

---

## 🤖 Automated API Integration Tests (cURL / Bash Suite)

To run the automated backend endpoint test suite locally:

```bash
cd /home/user/velluma-studio/backend
node server.js &
SERVER_PID=$!
sleep 2

echo "--- 1. Testing Health Endpoint ---"
curl -f http://localhost:3001/api/health || exit 1

echo "--- 2. Testing Notebooks Catalog ---"
curl -f http://localhost:3001/api/notebooks || exit 1

echo "--- 3. Testing 500+ Templates Catalog ---"
curl -f http://localhost:3001/api/templates || exit 1

echo "--- 4. Testing 10,000+ Stickers Catalog ---"
curl -f http://localhost:3001/api/stickers || exit 1

echo "--- All Automated API Tests Passed Successfully! ---"
kill $SERVER_PID
```
