# 🚀 Deployment Guide - Deller Autos

Complete guide for deploying to Render (Backend) and Vercel (Frontend)

## 📋 Prerequisites

- [x] GitHub account
- [x] Render account (free tier available)
- [x] Vercel account (free tier available)
- [x] MongoDB Atlas database
- [x] Gmail App Password

---

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Repository
Make sure your code is pushed to GitHub (follow instructions in main README).

### Step 2: Create Web Service on Render

1. Go to [render.com](https://render.com) and sign in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account and select the **Deller-Autos** repository

### Step 3: Configure Web Service

**Basic Settings:**
- **Name**: `deller-autos-backend`
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: `server`
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

### Step 4: Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add:

```
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dellerautos?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USER=dellerbusiness02@gmail.com
EMAIL_PASS=your-gmail-app-password
ADMIN_EMAIL=dellerbusiness02@gmail.com
CLIENT_URL=https://your-vercel-app.vercel.app
PORT=5000
```

**Important Notes:**
- Replace `MONGODB_URI` with your actual MongoDB connection string
- Generate a strong random string for `JWT_SECRET`
- Use Gmail App Password (not your regular password)
- Update `CLIENT_URL` after deploying frontend

### Step 5: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment (5-10 minutes)
3. Copy your backend URL: `https://deller-autos-backend.onrender.com`

### Step 6: Create Admin Account

After deployment, use Render Shell:
1. Go to your service dashboard
2. Click **"Shell"** tab
3. Run: `node create-admin.js`
4. Follow prompts to create admin

---

## 🎨 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

Update API URL for production. Create `client/.env.production`:

```env
REACT_APP_API_URL=https://deller-autos-backend.onrender.com
```

Then update `client/src/setupProxy.js` to use environment variable:

```javascript
const { createProxyMiddleware } = require('http-proxy-middleware');

const target = process.env.REACT_APP_API_URL || 'http://localhost:5000';

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: target,
      changeOrigin: true,
    })
  );
  
  app.use(
    '/uploads',
    createProxyMiddleware({
      target: target,
      changeOrigin: true,
    })
  );
};
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import **Deller-Autos** repository

### Step 3: Configure Project

**Framework Preset:** Create React App

**Build Settings:**
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `build`

### Step 4: Add Environment Variables

Add in Vercel dashboard:

```
REACT_APP_API_URL=https://deller-autos-backend.onrender.com
```

### Step 5: Deploy

1. Click **"Deploy"**
2. Wait for build (3-5 minutes)
3. Copy your frontend URL: `https://deller-autos.vercel.app`

### Step 6: Update Backend CORS

Go back to Render dashboard and update `CLIENT_URL` environment variable with your Vercel URL:

```
CLIENT_URL=https://deller-autos.vercel.app
```

Then restart the backend service.

---

## 🔐 Post-Deployment Security

### 1. Update MongoDB Network Access
- Go to MongoDB Atlas
- Network Access → Add IP Address
- Add: `0.0.0.0/0` (or Render's IPs)

### 2. Update CORS Settings
Make sure `server/index.js` has proper CORS:

```javascript
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### 3. Test Email Functionality
- Place a test order
- Check if emails are received
- If not, verify Gmail App Password

---

## 📊 Monitoring

### Render Dashboard
- Monitor backend logs
- Check response times
- View error rates

### Vercel Dashboard
- Monitor build logs
- Check deployment status
- View analytics

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** MongoDB connection timeout
**Solution:** 
- Check MongoDB Network Access whitelist
- Verify connection string in environment variables

**Problem:** Email not sending
**Solution:**
- Verify Gmail App Password (not regular password)
- Check EMAIL_USER and EMAIL_PASS variables
- Enable "Less secure app access" or use App Password

**Problem:** 404 on API calls
**Solution:**
- Verify CORS settings
- Check CLIENT_URL matches Vercel URL
- Ensure routes are properly defined

### Frontend Issues

**Problem:** API calls failing
**Solution:**
- Check REACT_APP_API_URL is correct
- Verify backend is running
- Check browser console for CORS errors

**Problem:** Images not loading
**Solution:**
- Verify uploads directory exists
- Check Render static file serving
- May need CDN for production images

**Problem:** Admin login not working
**Solution:**
- Create admin account using Render Shell
- Check JWT_SECRET is set
- Verify MongoDB connection

---

## 🔄 Updating Deployment

### Backend Updates
```bash
git add .
git commit -m "Update backend"
git push origin main
```
Render auto-deploys on push.

### Frontend Updates
```bash
git add .
git commit -m "Update frontend"
git push origin main
```
Vercel auto-deploys on push.

---

## 💰 Cost Estimate

- **MongoDB Atlas**: Free (512MB)
- **Render**: Free tier (sleeps after 15min inactivity)
- **Vercel**: Free tier (100GB bandwidth)

**Total**: $0/month for hobby projects

---

## 📞 Support

For deployment issues, contact:
- **Email**: dellerbusiness02@gmail.com
- **Phone**: +234 913 800 8234

---

**Last Updated**: December 2026
