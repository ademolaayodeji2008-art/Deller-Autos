# 🚗 Deller Autos - START HERE

Welcome to your Car Dealership Application! This guide will get you up and running in minutes.

## ✅ What You Have

A complete, production-ready car dealership web application with:

✨ **Customer Features:**
- Browse cars with images
- View detailed car information  
- Place orders with email & phone
- Select car colors
- Submit reviews and ratings
- Email confirmations

✨ **Admin Features:**
- Secure admin dashboard
- Add/Edit/Delete cars
- Upload multiple images per car
- View and manage orders
- Update order status
- Moderate customer reviews
- Email notifications for new orders

## 🎯 Quick Start (3 Simple Steps)

### Step 1: Run Setup Script
Open PowerShell in this directory and run:

```powershell
.\setup.ps1
```

This will:
- Install all dependencies (backend & frontend)
- Create uploads folder
- Generate .env file

### Step 2: Configure Environment
1. Open `.env` file
2. Update these values:
   ```env
   MONGODB_URI=mongodb://localhost:27017/deller-autos
   JWT_SECRET=change_this_to_random_string
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ADMIN_EMAIL=admin@dellerautos.com
   ```

**MongoDB Options:**
- **Local**: Install MongoDB and run `mongod`
- **Cloud**: Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free tier available)

**Email Setup (Optional):**
- Enable 2FA on Gmail
- Generate App Password: Google Account → Security → 2-Step Verification → App Passwords
- Copy 16-character password to `EMAIL_PASS`

### Step 3: Start the Application

**Option A - Start Everything Together:**
```powershell
npm run dev
```

**Option B - Start Separately:**
```powershell
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
cd client
npm start
```

## 🔐 Create Admin Account

After starting the server, run:

```powershell
.\create-admin.ps1
```

Or manually create using this PowerShell command:

```powershell
$body = @{
    username = "admin"
    email = "admin@dellerautos.com"
    password = "admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

## 🌐 Access Your Application

- **Customer Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123` (or what you set)

## 📚 Documentation Files

- **README.md** - Complete documentation
- **QUICKSTART.md** - Detailed setup guide
- **PROJECT_STRUCTURE.md** - Code architecture & API docs
- **This File** - Quick start instructions

## 🎨 Usage Examples

### As Admin:

1. **Login**
   - Go to http://localhost:3000/admin/login
   - Enter your credentials

2. **Add Your First Car**
   - Click "Add Car" in navigation
   - Fill in car details:
     - Brand: Toyota
     - Model: Camry
     - Year: 2024
     - Price: 25000
     - Description: Reliable sedan with great features
     - Colors: Black, White, Silver
     - Features: Bluetooth, Backup Camera, Sunroof
   - Upload 1-5 images
   - Click "Add Car"

3. **View Dashboard**
   - See statistics (total cars, orders, reviews)
   - View recent orders

### As Customer:

1. **Browse Cars**
   - Visit http://localhost:3000
   - See all available cars

2. **Place an Order**
   - Click on any car
   - Scroll to order form
   - Fill in:
     - Your name
     - Email address  
     - Phone number
     - Preferred color
   - Submit order
   - Check your email for confirmation

3. **Write a Review**
   - View car details
   - Scroll to reviews section
   - Submit your rating and comment
   - Admin will approve it

## 🔧 Common Issues & Solutions

### "Cannot connect to MongoDB"
**Solution:** 
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas and update `MONGODB_URI` in `.env`

### "Port 3000 or 5000 already in use"
**Solution:**
```powershell
# Kill the process
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
# Or change PORT in .env
```

### "Images not uploading"
**Solution:**
```powershell
# Ensure uploads folder exists
New-Item -ItemType Directory -Path "uploads" -Force
```

### "Admin already exists"
**Solution:** You already have an admin account. Try logging in or use different credentials.

### "Email not sending"
**Solution:**
- Verify Gmail App Password (not regular password)
- Check EMAIL_USER and EMAIL_PASS in .env
- Emails are optional - app works without them

## 📱 Tech Stack

**Frontend:**
- React 18
- React Router
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT Auth
- Nodemailer

## 🎯 Next Steps

1. ✅ Complete setup using steps above
2. ✅ Create admin account
3. ✅ Add your first car
4. ✅ Test placing an order
5. ✅ Test review submission
6. 📖 Read full documentation in README.md
7. 🚀 Customize for your business

## 🎨 Customization Ideas

- Change color scheme in CSS files
- Update company name in Navbar.js
- Add your logo
- Customize email templates in `server/utils/email.js`
- Add more car specifications
- Integrate payment gateway

## 📞 Need Help?

1. Check **QUICKSTART.md** for detailed instructions
2. Review **PROJECT_STRUCTURE.md** for code architecture
3. Check console for error messages
4. Verify all environment variables are set
5. Ensure MongoDB and servers are running

## 🎉 You're Ready!

Your car dealership application is fully set up and ready to use. Start adding cars and taking orders!

**Happy Selling! 🚗💨**
