# Deller Autos - Backend Server

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Then edit .env with your settings

# Start server
npm start

# Or with auto-reload (development)
npm run dev
```

## 📡 API Endpoints

**Base URL:** `http://localhost:5000`

### Health Check
- `GET /api/health` - Check if server is running

### Authentication
- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token

### Cars
- `GET /api/cars` - Get all cars (public)
- `GET /api/cars/:id` - Get single car (public)
- `POST /api/cars` - Create car (admin, multipart/form-data)
- `PUT /api/cars/:id` - Update car (admin)
- `DELETE /api/cars/:id` - Delete car (admin)

### Orders
- `POST /api/orders` - Create order (public)
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:id` - Get single order (admin)
- `PATCH /api/orders/:id/status` - Update order status (admin)
- `DELETE /api/orders/:id` - Delete order (admin)

### Reviews
- `GET /api/reviews` - Get approved reviews (public)
- `GET /api/reviews/car/:carId` - Get car reviews (public)
- `POST /api/reviews` - Submit review (public)
- `GET /api/reviews/admin/all` - Get all reviews (admin)
- `PATCH /api/reviews/:id/approve` - Approve review (admin)
- `DELETE /api/reviews/:id` - Delete review (admin)

## 🔐 Environment Variables

Required in `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/deller-autos
PORT=5000
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@dellerautos.com
CLIENT_URL=http://localhost:3000
```

## 📁 Project Structure

```
server/
├── middleware/
│   ├── auth.js       # JWT authentication
│   └── upload.js     # Multer file upload
├── models/
│   ├── Admin.js      # Admin schema
│   ├── Car.js        # Car schema
│   ├── Order.js      # Order schema
│   └── Review.js     # Review schema
├── routes/
│   ├── auth.js       # Auth endpoints
│   ├── cars.js       # Car endpoints
│   ├── orders.js     # Order endpoints
│   └── reviews.js    # Review endpoints
├── utils/
│   └── email.js      # Email notifications
├── index.js          # Server entry point
├── package.json
└── .env              # Environment variables
```

## 🗄️ Database Schema

### Admin
- username (unique)
- email (unique)
- password (hashed)
- role

### Car
- brand, model, year
- price, description
- colors (array)
- images (array)
- features (array)
- transmission, fuelType
- mileage, stock
- isAvailable

### Order
- car (ref to Car)
- customerName, email, phone
- selectedColor
- status (pending/confirmed/processing/completed/cancelled)
- notes, totalPrice

### Review
- car (ref to Car)
- customerName, email
- rating (1-5)
- comment
- isApproved

## 📧 Email Notifications

Automatic emails sent for:
- New order (to admin)
- Order confirmation (to customer)

Setup Gmail App Password:
1. Enable 2FA on Gmail
2. Generate App Password
3. Add to EMAIL_PASS in .env

## 🛡️ Security

- JWT authentication for admin routes
- Bcrypt password hashing
- File upload validation
- CORS enabled
- Input validation

## 🧪 Testing

```bash
# Test server health
curl http://localhost:5000/api/health

# Register admin
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@test.com","password":"admin123"}'
```

## 🐛 Troubleshooting

**MongoDB Connection Failed:**
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Use MongoDB Atlas for cloud database

**Port Already in Use:**
```bash
# Change PORT in .env
PORT=5001
```

**Email Not Sending:**
- Verify Gmail app password
- Check EMAIL_USER and EMAIL_PASS
- Ensure 2FA is enabled

## 📦 Dependencies

- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT auth
- bcryptjs - Password hashing
- multer - File uploads
- nodemailer - Email service
- cors - Cross-origin requests
- dotenv - Environment variables

---

**Server Ready!** 🎉
