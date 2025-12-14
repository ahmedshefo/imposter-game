# Quick Start - Hosting IMPOSTER Game

## 🎯 Overview
You need to deploy **2 parts**:
1. **Frontend** (React app) → **Vercel** (FREE)
2. **Backend** (Socket.IO server) → **Railway** (FREE tier available)

---

## 📋 Prerequisites
- GitHub account
- Vercel account (free) - [vercel.com](https://vercel.com)
- Railway account (free) - [railway.app](https://railway.app)

---

## 🚀 Step-by-Step Deployment

### STEP 1: Push Code to GitHub

1. **Initialize Git** (if not done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it: `imposter-game`
   - Click "Create repository"

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/imposter-game.git
   git branch -M main
   git push -u origin main
   ```

---

### STEP 2: Deploy Backend to Railway

1. **Go to Railway**:
   - Visit [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `imposter-game` repository

3. **Configure Service**:
   - Click on the new service
   - Go to **Settings** tab
   - Set **Root Directory**: `server`
   - Set **Start Command**: `npm start`
   - Click "Save"

4. **Get Your Backend URL**:
   - Go to **Settings** → **Networking**
   - Click "Generate Domain"
   - Copy the URL (e.g., `https://imposter-server.railway.app`)
   - **SAVE THIS URL** - you'll need it!

5. **Add Environment Variable** (optional):
   - Go to **Variables** tab
   - Add: `FRONTEND_URL` = (you'll add this after deploying frontend)

---

### STEP 3: Deploy Frontend to Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**:
   - Click "Add New Project"
   - Import your `imposter-game` repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `client` (IMPORTANT!)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - Click "Deploy"

4. **Wait for Deployment**:
   - Vercel will build and deploy
   - Copy your frontend URL (e.g., `https://imposter-game.vercel.app`)
   - **SAVE THIS URL**

---

### STEP 4: Connect Frontend to Backend

1. **Update Vercel Environment Variable**:
   - Go to your Vercel project
   - Click **Settings** → **Environment Variables**
   - Add new variable:
     - **Name**: `VITE_SERVER_URL`
     - **Value**: Your Railway backend URL (from Step 2)
     - **Environment**: Production, Preview, Development (select all)
   - Click "Save"

2. **Redeploy Frontend**:
   - Go to **Deployments** tab
   - Click the 3 dots on latest deployment
   - Click "Redeploy"

3. **Update Railway Environment Variable** (optional but recommended):
   - Go back to Railway
   - **Variables** tab
   - Add: `FRONTEND_URL` = Your Vercel frontend URL
   - This updates CORS to allow your frontend

---

### STEP 5: Test Your Game

1. **Open your Vercel URL** in browser
2. **Check Browser Console** (F12):
   - Should see: "متصل بالخادم" (Connected to server)
3. **Test Creating a Room**:
   - Enter your name
   - Click "إنشاء غرفة" (Create Room)
   - Should see waiting room

---

## ✅ Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed on Railway
- [ ] Backend URL copied
- [ ] Frontend deployed on Vercel
- [ ] Frontend URL copied
- [ ] `VITE_SERVER_URL` set in Vercel
- [ ] `FRONTEND_URL` set in Railway (optional)
- [ ] Frontend redeployed
- [ ] Game tested and working

---

## 🔧 Troubleshooting

### Connection Issues

**Problem**: Frontend can't connect to backend

**Solutions**:
1. Check `VITE_SERVER_URL` in Vercel matches Railway URL
2. Make sure Railway service is running (green status)
3. Check Railway logs for errors
4. Verify CORS settings in `server/socket.js` and `server/index.js`

### Build Errors

**Problem**: Vercel build fails

**Solutions**:
1. Check Root Directory is set to `client`
2. Verify `package.json` has correct build script
3. Check build logs in Vercel dashboard

### Backend Not Starting

**Problem**: Railway shows error

**Solutions**:
1. Check Root Directory is set to `server`
2. Verify Start Command is `npm start`
3. Check Railway logs for specific errors
4. Make sure `package.json` has `"type": "module"`

---

## 📝 Important Notes

1. **Railway Free Tier**:
   - 500 hours/month free
   - Service sleeps after inactivity
   - First request may be slow (waking up)

2. **Vercel Free Tier**:
   - Unlimited deployments
   - Automatic HTTPS
   - Global CDN

3. **Environment Variables**:
   - Must be set in both platforms
   - Frontend: `VITE_SERVER_URL`
   - Backend: `FRONTEND_URL` (optional)

4. **CORS**:
   - Backend automatically allows your Vercel domain
   - If you add custom domain, update CORS in backend

---

## 🎉 You're Done!

Your game should now be live at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-app.railway.app`

Share the frontend URL with players to start playing!

