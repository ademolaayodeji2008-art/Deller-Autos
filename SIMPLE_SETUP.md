# 🚗 Deller Autos - Simple Setup Guide

## Works on Windows, Mac, and Linux!

### Step 1: Install Everything
```bash
npm install
cd client
npm install
cd ..
```

### Step 2: Create .env file
Copy `.env.example` to `.env` and edit it:
```env
MONGODB_URI=mongodb://localhost:27017/deller-autos
PORT=5000
JWT_SECRET=mySecretKey123
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@dellerautos.com
CLIENT_URL=http://localhost:3000
```

### Step 3: Create uploads folder
Just create a folder named `uploads` in the project root.

Or use command line:
- **Mac/Linux**: `mkdir uploads`
- **Windows**: `mkdir uploads` or just right-click → New Folder

### Step 4: Start MongoDB
- **Local**: Run `mongod` 
- **Cloud**: Use [MongoDB Atlas](https://mongodb.com/cloud/atlas) (free) and update MONGODB_URI

### Step 5: Start the application

**Terminal 1 - Start Backend:**
```bash
npm run server
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```

**Or start both together:**
```bash
npm run dev
```

### Step 6: Create Admin Account

**Easiest way (works everywhere):**
```bash
node create-admin.js
```

Just follow the prompts!

**Or open `create-admin.html` in your browser and use the form.**

### Step 7: Access Your App

- Customer Site: http://localhost:3000
- Admin Login: http://localhost:3000/admin/login

**Default credentials:**
- Username: `admin`
- Password: `admin123`

---

## That's It! 🎉

Your car dealership app is now running!

### Quick Actions:
1. Login as admin
2. Add your first car
3. Test placing an order
4. Try submitting a review

### Need Help?
- Check README.md for detailed docs
- All Node.js commands work on any system
- No PowerShell knowledge needed!
