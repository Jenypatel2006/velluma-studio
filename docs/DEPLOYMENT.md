# 🚀 Velluma Studio — Production & Cloud Deployment Guide

This document outlines the architecture for deploying **Velluma Studio** to production using **Supabase (PostgreSQL + Auth + Storage)** for the backend database and **Vercel / Netlify / AWS CloudFront** for the global frontend CDN.

---

## 🗄️ Phase 1: Supabase / PostgreSQL Database Setup

1. **Create a Supabase Project**:
   * Log into [Supabase.com](https://supabase.com) and create a new project (`velluma-enterprise-db`).
2. **Execute the Database Schema**:
   * Open the **SQL Editor** in your Supabase dashboard.
   * Copy the contents of `velluma-studio/database/supabase_schema.sql` and execute the script.
   * This generates all 10 production tables (`profiles`, `folders`, `notebooks`, `pages`, `infinite_canvases`, `templates`, `stickers`, `habit_trackers`, `vault_locks`, `community_posts`) along with **Row Level Security (RLS)** policies and performance indexes.
3. **Retrieve API Credentials**:
   * Go to **Project Settings > API**.
   * Copy your **Project URL** (`SUPABASE_URL`) and your **anon / public API key** (`SUPABASE_ANON_KEY`).

---

## ☁️ Phase 2: Backend API Deployment on Render / Railway / Heroku

If running the custom Express API server (`backend/server.js`) for complex sync workflows:
1. Connect your GitHub repository containing `velluma-studio/backend` to **Railway.app** or **Render.com**.
2. Set the following environment variables in your cloud provider dashboard:
   ```env
   PORT=3001
   JWT_SECRET=your_secure_256bit_production_secret_key
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your_supabase_service_role_key
   ```
3. Deploy the service. Your REST API will be live at `https://api.velluma-studio.yourdomain.com`.

---

## 🌐 Phase 3: Global Frontend CDN Deployment (Vercel / Netlify)

Because Velluma Studio is architected as an ultra-fast Single Page Application / Hybrid app (`index.html` or compiled React bundle):

### Deploying via Vercel CLI
1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Navigate to `velluma-studio/` and deploy:
   ```bash
   cd /home/user/velluma-studio
   vercel --prod
   ```
3. Configure your custom domain (`https://studio.yourdomain.com`).

---

## 💾 Phase 4: Cloud Backup Storage & OAuth Verification
To enable native cloud backups (`Google Drive API`, `Dropbox API`, `OneDrive Graph API`, and `Apple Sign-In`):
1. **Google Cloud Console**: Enable the **Google Drive API** and generate OAuth 2.0 Client IDs. Set authorized redirect URIs to your production Vercel domain.
2. **Dropbox Developer Console**: Create a Dropbox API App with `files.content.write` and `files.content.read` permissions.
3. **Apple Developer Portal**: Configure Service IDs and Apple Sign-In private keys (`.p8`) for secure Apple Login.

---

## ⚡ Performance Optimization & Caching Strategy
* **CDN Edge Caching**: Serve all static vector SVG icons, sticker libraries, and template thumbnails with `Cache-Control: public, max-age=31536000, immutable`.
* **Local First Strategy**: When offline, data writes to `IndexedDB`. Upon network reconnection, background Web Workers sync local deltas with Supabase in batches (`Auto-Save & Sync Engine`).
