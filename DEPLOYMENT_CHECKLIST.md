# ✅ Deployment Checklist - Deller Autos

## 🎉 Repository Successfully Pushed!

Your code is now live at: https://github.com/ademolaayodeji2008-art/Deller-Autos

---

## 📋 Next Steps for Deployment

### 1️⃣ Deploy Backend to Render (5-10 minutes)

**Go to**: https://render.com

1. ✅ Sign in / Create account
2. ✅ Click "New +" → "Web Service"
3. ✅ Connect GitHub account
4. ✅ Select repository: **Deller-Autos**
5. ✅ Configure settings:
   - **Name**: `deller-autos-backend`
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

6. ✅ Add Environment Variables:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://ademolaayodeji2008_db_user:sMuPUKemP3tr554r@dellerautos.ljdwkqd.mongodb.net/dellerautos?retryWrites=true&w=majority
   JWT_SECRET=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMzQ1IiwibmFtZSI6IkphbmUgRG9lIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3OTcwMzQ1NzQsImV4cCI6MTc5NzAzODE3NH0.m-0Y_KUY7yEWB9lQsbdwDDJTVdDSk7z86vVZZEpl_-Y
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=465
   EMAIL_USER=dellerbusiness02@gmail.com
   EMAIL_PASS=awpbeenavovogdky
   ADMIN_EMAIL=dellerbusiness02@gmail.com
   CLIENT_URL=https://deller-autos.vercel.app
   PORT=5000
   ```

7. ✅ Click "Create Web Service"
8. ✅ **Copy your backend URL** (e.g., https://deller-autos-backend.onrender.com)

---

### 2️⃣ Deploy Frontend to Vercel (3-5 minutes)

**Go to**: https://vercel.com

1. ✅ Sign in / Create account
2. ✅ Click "Add New..." → "Project"
3. ✅ Import repository: **Deller-Autos**
4. ✅ Configure settings:
   - **Framework**: Create React App
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

5. ✅ Add Environment Variable:
   ```
   REACT_APP_API_URL=https://deller-autos-backend.onrender.com
   ```
   (Use the URL you copied from Render)

6. ✅ Click "Deploy"
7. ✅ **Copy your frontend URL** (e.g., https://deller-autos.vercel.app)

---

### 3️⃣ Update Backend with Frontend URL

1. ✅ Go back to Render dashboard
2. ✅ Open your backend service
3. ✅ Go to "Environment" tab
4. ✅ Update `CLIENT_URL` with your Vercel URL
5. ✅ Save changes (backend will auto-restart)

---

### 4️⃣ Create Admin Account

**Option A: Use Render Shell**
1. Go to Render dashboard
2. Click "Shell" tab
3. Run: `node create-admin.js`
4. Follow prompts

**Option B: Use API Directly**
```bash
curl -X POST https://deller-autos-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "dellerbusiness02@gmail.com",
    "password": "YourSecurePassword123"
  }'
```

---

### 5️⃣ Test Your Deployment

1. ✅ Visit your Vercel URL
2. ✅ Check if homepage loads
3. ✅ Go to: `https://your-vercel-url.vercel.app/admin/login`
4. ✅ Login with admin credentials
5. ✅ Add a test car
6. ✅ Place a test order
7. ✅ Check if email arrives

---

## 🔧 Important Configuration Updates

### Update MongoDB Network Access
1. Go to MongoDB Atlas: https://cloud.mongodb.com
2. Network Access → Add IP Address
3. Add: `0.0.0.0/0` (allow from anywhere)

### Update CORS in Backend
Already configured! Your `server/index.js` uses:
```javascript
app.use(cors());
```

---

## 📞 Support Contacts

**Company**: Deller Autos
**Phone**: +234 913 800 8234
**Email**: dellerbusiness02@gmail.com
**Location**: Lagos, Nigeria

---

## 🎯 Final URLs

After deployment, update this section:

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend.onrender.com
- **GitHub**: https://github.com/ademolaayodeji2008-art/Deller-Autos
- **Admin Login**: https://your-app.vercel.app/admin/login

---

## 💡 Tips

- Render free tier sleeps after 15 minutes of inactivity
- First request after sleep may take 30-60 seconds
- Vercel provides automatic HTTPS
- Both services auto-deploy on git push

---

**Created**: December 2026
**Status**: ✅ Ready for Deployment
