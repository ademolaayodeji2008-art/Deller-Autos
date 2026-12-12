# Quick Start Guide - Deller Autos

## 🚀 Fast Setup (5 minutes)

### 1. Install Dependencies

```powershell
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Create Uploads Folder

**Windows (PowerShell):**
```powershell
New-Item -ItemType Directory -Path "uploads" -Force
```

**Mac/Linux (Terminal):**
```bash
mkdir -p uploads
```

**Or simply:** Create a folder named `uploads` in the project root manually

### 3. Setup Environment

Copy `.env.example` to `.env` and update:

```env
MONGODB_URI=mongodb://localhost:27017/deller-autos
PORT=5000
JWT_SECRET=mySecretKey123!@#
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
ADMIN_EMAIL=admin@dellerautos.com
CLIENT_URL=http://localhost:3000
```

### 4. Start MongoDB

```powershell
# If MongoDB is installed locally
mongod
```

**OR use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update MONGODB_URI in .env

### 5. Create Admin Account

Start the server first:

```bash
npm run server
```

Then create admin account using **the simplest method**:

#### ✅ Recommended: Using Node.js Script (Works everywhere)

```bash
node create-admin.js
```

This interactive script works on Windows, Mac, and Linux! Just answer the prompts.

#### Alternative Methods:

<details>
<summary>Click to see other options</summary>

**Option 1: Open HTML file in browser**
- Double-click `create-admin.html`
- Fill the form
- Click submit

**Option 2: Using curl (if installed)**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@dellerautos.com","password":"admin123"}'
```

**Option 3: Using Postman/Thunder Client**
- POST to `http://localhost:5000/api/auth/register`
- Body: `{"username":"admin","email":"admin@dellerautos.com","password":"admin123"}`

</details>

### 6. Setup Gmail (Optional - for email notifications)

1. Enable 2-Factor Authentication on your Gmail
2. Generate App Password:
   - Google Account → Security → 2-Step Verification → App Passwords
3. Copy the 16-character password to EMAIL_PASS in .env

### 7. Run the Application

```powershell
# Option 1: Run both frontend and backend together
npm run dev

# Option 2: Run separately
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
cd client
npm start
```

### 8. Access the Application

- **Customer Site**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123`

## 📝 First Steps

### As Admin:
1. Login at `/admin/login`
2. Click "Add Car" to add your first car
3. Upload car images and fill in details
4. View dashboard to see stats

### As Customer:
1. Browse cars on homepage
2. Click "View Details" on any car
3. Fill out order form
4. Submit a review

## 🔧 Troubleshooting

**Port Already in Use:**
```powershell
# Change PORT in .env to 5001 or another port
```

**MongoDB Connection Error:**
```powershell
# Make sure MongoDB is running
# Or use MongoDB Atlas cloud database
```

**Images Not Uploading:**
```powershell
# Ensure uploads folder exists
New-Item -ItemType Directory -Path "uploads" -Force
```

**Can't Login:**
```powershell
# Recreate admin account using the PowerShell command in Step 5
```

## 📦 Testing Data

Want to add test cars quickly? Use this PowerShell script:

```powershell
# Save as add-test-car.ps1 and run after logging in
$token = "YOUR_ADMIN_TOKEN_HERE"

$headers = @{
    "Authorization" = "Bearer $token"
}

# You'll need to use Postman or similar tool for file uploads
# Or manually add through the web interface
```

## 🎉 You're All Set!

The application is now running. Start adding cars and taking orders!

For detailed documentation, see README.md
