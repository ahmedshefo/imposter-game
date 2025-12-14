# Deployment Guide - IMPOSTER Game

## Overview
This project has two parts:
1. **Frontend (Client)** - React app → Deploy to **Vercel**
2. **Backend (Server)** - Node.js + Socket.IO → Deploy to **Railway/Render/Fly.io** (Vercel doesn't support WebSockets well)

---

## Part 1: Deploy Frontend to Vercel

### Option A: Using Vercel CLI

1. **Install Vercel CLI** (if not installed):
   ```bash
   npm i -g vercel
   ```

2. **Navigate to client folder**:
   ```bash
   cd client
   ```

3. **Login to Vercel**:
   ```bash
   vercel login
   ```

4. **Deploy**:
   ```bash
   vercel
   ```
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Press Enter for default)
   - Directory? **./** (current directory)
   - Override settings? **No**

5. **Add Environment Variable**:
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `VITE_SERVER_URL` = `https://your-backend-url.com`
   - Redeploy after adding the variable

### Option B: Using Vercel Dashboard (GitHub)

1. **Push code to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - **Root Directory**: Set to `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

3. **Add Environment Variable**:
   - In project settings, add: `VITE_SERVER_URL` = `https://your-backend-url.com`
   - Redeploy

---

## Part 2: Deploy Backend (Choose One Platform)

### Option A: Railway (Recommended - Easy & Free Tier)

1. **Go to [railway.app](https://railway.app)**
2. **Sign up** with GitHub
3. **New Project** → **Deploy from GitHub repo**
4. **Select your repository**
5. **Add Service** → **Empty Service**
6. **Settings**:
   - **Root Directory**: `server`
   - **Start Command**: `npm start`
7. **Environment Variables**:
   - `PORT` = `3000` (or leave default)
   - `NODE_ENV` = `production`
8. **Generate Domain** → Copy the URL (e.g., `https://your-app.railway.app`)
9. **Update Frontend**: Set `VITE_SERVER_URL` in Vercel to this Railway URL

### Option B: Render

1. **Go to [render.com](https://render.com)**
2. **Sign up** with GitHub
3. **New** → **Web Service**
4. **Connect GitHub** → Select repository
5. **Settings**:
   - **Name**: `imposter-server`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. **Environment Variables**:
   - `PORT` = `3000`
   - `NODE_ENV` = `production`
7. **Deploy** → Copy the URL
8. **Update Frontend**: Set `VITE_SERVER_URL` in Vercel

### Option C: Fly.io

1. **Install Fly CLI**:
   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Login**:
   ```bash
   fly auth login
   ```

3. **Navigate to server folder**:
   ```bash
   cd server
   ```

4. **Launch app**:
   ```bash
   fly launch
   ```

5. **Follow prompts** and deploy

---

## Part 3: Update CORS Settings

After deploying backend, update `server/socket.js`:

```javascript
const io = new Server(server, {
  cors: {
    origin: ['https://your-vercel-app.vercel.app', 'http://localhost:5173'],
    methods: ['GET', 'POST']
  }
});
```

And `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-vercel-app.vercel.app', 'http://localhost:5173'],
  credentials: true
}));
```

---

## Part 4: Final Steps

1. **Update Frontend Environment Variable** in Vercel:
   - `VITE_SERVER_URL` = Your backend URL (Railway/Render/Fly.io)

2. **Redeploy Frontend** on Vercel

3. **Test the connection**:
   - Open your Vercel app
   - Check browser console for connection logs
   - Try creating a room

---

## Quick Checklist

- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Railway/Render/Fly.io
- [ ] CORS updated in backend with Vercel URL
- [ ] Environment variable `VITE_SERVER_URL` set in Vercel
- [ ] Both services are running
- [ ] Tested connection between frontend and backend

---

## Troubleshooting

**Connection Issues:**
- Check CORS settings include your Vercel URL
- Verify `VITE_SERVER_URL` is set correctly
- Check backend logs for errors
- Ensure backend is using HTTPS (required for WebSockets in production)

**Build Errors:**
- Make sure `package.json` has correct build scripts
- Check Node.js version compatibility
- Review build logs in Vercel dashboard

