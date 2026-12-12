# Deller Autos - Professional Development Setup

## 🏗️ Project Structure

```
Deller AUTOS/
├── server/           # Backend (Node.js/Express)
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── index.js
│   ├── package.json
│   └── .env
├── client/           # Frontend (React)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
└── uploads/          # File storage
```

## 🚀 Quick Start (Professional Way)

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 2. Configure Environment

**Backend** - Create `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/deller-autos
PORT=5000
JWT_SECRET=mySecretKey123
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@dellerautos.com
CLIENT_URL=http://localhost:3000
```

### 3. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# or
npm start
# Client runs on http://localhost:3000
```

## 📝 Available Commands

### Backend (server/)
```bash
npm start       # Start production server
npm run dev     # Start with nodemon (auto-reload)
```

### Frontend (client/)
```bash
npm start       # Start development server (port 3000)
npm run dev     # Same as start
npm run build   # Build for production
npm test        # Run tests
```

## 🔧 Development Workflow

1. **Start Backend First:**
   ```bash
   cd server
   npm start
   ```
   Wait for "Server running on port 5000"

2. **Start Frontend:**
   ```bash
   cd client
   npm run dev
   ```
   Opens browser at http://localhost:3000

3. **Create Admin:**
   ```bash
   # From root directory
   node create-admin.js
   ```

## 🗄️ Database Setup

### Option 1: MongoDB Local
```bash
# Install MongoDB
# Windows: https://www.mongodb.com/try/download/community

# Start MongoDB
mongod
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account: https://mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `server/.env`

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Health:** http://localhost:5000/api/health

## 📦 Project Dependencies

**Backend:**
- express (Web framework)
- mongoose (MongoDB ODM)
- jsonwebtoken (Authentication)
- bcryptjs (Password hashing)
- multer (File uploads)
- nodemailer (Email service)
- cors (Cross-origin requests)
- dotenv (Environment variables)

**Frontend:**
- react (UI library)
- react-router-dom (Routing)
- axios (HTTP client)

## 🔐 Security Notes

- Never commit `.env` files
- Change JWT_SECRET in production
- Use strong passwords for admin accounts
- Enable 2FA for email accounts

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**MongoDB connection failed:**
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Try MongoDB Atlas instead

**Module not found:**
```bash
# Reinstall dependencies
cd server
rm -rf node_modules
npm install

cd client
rm -rf node_modules
npm install
```

## 📚 Documentation

- Full API docs: See API endpoints in routes/
- Component docs: See client/src/components/
- Database schema: See server/models/

## 🎯 Next Steps

1. Set up MongoDB
2. Start both servers
3. Create admin account
4. Add your first car
5. Test order placement
6. Configure email notifications

---

**Happy Coding!** 🚀
