# 🚗 Deller Autos

A professional full-stack car dealership web application with stunning 3D animations, admin dashboard, and customer order system.

## ✨ Features

- **Stunning 3D Hero Section** with fullscreen AMG video
- **Car Catalog** with detailed vehicle information
- **Customer Order System** with email notifications
- **Review & Rating System** for customer feedback
- **Admin Dashboard** for car management
- **Color Selection** for available vehicles
- **Responsive Design** with dark theme and gradient animations
- **Email Notifications** via Gmail for orders

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- CSS3 with 3D animations

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer (file uploads)
- Nodemailer (email)

## 📁 Project Structure

```
Deller AUTOS/
├── client/                 # React frontend
│   ├── public/
│   │   ├── AMG video.mp4
│   │   └── images/
│   └── src/
│       ├── components/     # Reusable components
│       ├── pages/          # Page components
│       ├── context/        # React context
│       └── App.js
├── server/                 # Express backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth & upload middleware
│   ├── utils/             # Email utilities
│   └── index.js
└── uploads/               # Car images storage
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Gmail account with App Password

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/ademolaayodeji2008-art/Deller-Autos.git
cd "Deller AUTOS"
```

2. **Install Backend Dependencies**
```bash
cd server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../client
npm install
```

4. **Configure Environment Variables**

Create `server/.env` file:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
ADMIN_EMAIL=admin_email@gmail.com
CLIENT_URL=http://localhost:3000
```

5. **Create Admin Account**
```bash
cd ..
node create-admin.js
```
Follow the prompts to create your admin account.

## 🎯 Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd server
npm start
```
Backend runs on http://localhost:5000

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```
Frontend runs on http://localhost:3000

## 📱 Contact Information

- **Phone**: +234 913 800 8234
- **Email**: dellerbusiness02@gmail.com
- **Location**: Lagos, Nigeria

## 🌐 Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect Render to your repository
3. Set environment variables in Render dashboard
4. Deploy from `server` directory

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set `REACT_APP_API_URL` environment variable
4. Deploy from `client` directory

## 📋 Admin Features

- Add new cars with multiple images
- Edit existing car details
- Manage customer orders
- Approve/reject reviews
- View dashboard statistics
- Update order status

## 🎨 Design Features

- Fullscreen hero video with AMG showcase
- 3D transform animations
- Gradient text effects with glow
- Floating car animations
- Smooth transitions and hover effects
- Dark theme with purple/blue gradients
- Responsive mobile design

## 💳 Currency

All prices are displayed in Nigerian Naira (₦)

## 📄 License

This project is private and proprietary.

## 👨‍💻 Developer

Developed by Deller Autos Team

---

**Business Hours:**
- Monday - Friday: 9:00 AM - 6:00 PM
- Saturday: 10:00 AM - 4:00 PM
- Sunday: Closed
