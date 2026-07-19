# 🛠️ Velluma Studio — Comprehensive Installation & Setup Guide

This guide walks you through setting up **Velluma Studio** on any environment: local development machines, Docker containers, or desktop standalone installation via Electron/Tauri.

---

## 📋 System Requirements
* **Operating System**: macOS, Windows 10/11, Linux (Ubuntu/Debian/Fedora), or any modern Web Browser (Chrome, Safari, Firefox, Edge).
* **Node.js**: Version 18.0.0 or higher (`Node 20.x recommended`).
* **npm**: Version 9.x or higher (`npm 10.x recommended`).
* **Storage**: At least 50 MB of available disk space.

---

## 🚀 Step 1: Clone or Extract Workspace
If you are inside the `/home/user/velluma-studio` folder, you already have all files required.
```bash
cd /home/user/velluma-studio
```

---

## 📦 Step 2: Backend API Server Setup
The backend handles REST API requests, cloud sync adapters, and template/sticker catalogs.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install required Node modules (`express`, `cors`, `jsonwebtoken`):
   ```bash
   npm install
   ```
3. Start the server in Development or Production mode:
   ```bash
   # Start Server (Default Port: 3001)
   npm start
   ```
4. Verify the server is running by opening a new terminal or browser tab:
   ```bash
   curl http://localhost:3001/api/health
   ```
   You should receive an online JSON status response:
   ```json
   {
     "status": "ONLINE",
     "system": "Velluma Studio Enterprise API",
     "version": "2.5.0",
     "timestamp": "2026-07-19T..."
   }
   ```

---

## 🖥️ Step 3: Standalone & Frontend Launch Options

### Option A: Direct Standalone Launch (`index.html`)
For instant access with zero compilation or external network dependencies, double-click **`index.html`** in the root `velluma-studio/` directory or open it directly in Chrome/Safari/Firefox (`file:///path/to/velluma-studio/index.html`).

### Option B: Local API Server Hosting (`http://localhost:3001`)
When the Node backend server is running (`node server.js`), open your browser to:
```text
http://localhost:3001
```
The backend automatically hosts the master application and proxies all data read/write commands directly to your local database engine.

---

## 🐳 Step 4: Docker Container Deployment (Optional)
To run Velluma Studio inside an isolated Docker container:

1. Create a `Dockerfile` in the root directory:
   ```dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY backend/package*.json ./backend/
   RUN cd backend && npm install --production
   COPY . .
   EXPOSE 3001
   CMD ["node", "backend/server.js"]
   ```
2. Build and run the Docker image:
   ```bash
   docker build -t velluma-studio .
   docker run -d -p 3001:3001 --name velluma-app velluma-studio
   ```
3. Access your containerized digital workspace at `http://localhost:3001`.

---

## 🛠️ Troubleshooting & FAQ
* **Port 3001 already in use?**
  Set the `PORT` environment variable before running the server:
  ```bash
  PORT=4000 node server.js
  ```
* **Offline storage limits?**
  Modern browsers grant up to several gigabytes of local `IndexedDB` storage. Velluma Studio compresses vector stroke data and raster screenshots automatically.
