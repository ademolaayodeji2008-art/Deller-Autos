# Deller Autos - Project Structure

## 📁 Directory Structure

```
Deller AUTOS/
│
├── client/                          # React Frontend Application
│   ├── public/
│   │   └── index.html              # HTML template
│   │
│   ├── src/
│   │   ├── components/             # Reusable React components
│   │   │   ├── Navbar.js          # Navigation bar
│   │   │   ├── Navbar.css
│   │   │   ├── CarCard.js         # Car display card
│   │   │   ├── CarCard.css
│   │   │   └── PrivateRoute.js    # Protected route wrapper
│   │   │
│   │   ├── context/               # React Context API
│   │   │   └── AuthContext.js    # Authentication state management
│   │   │
│   │   ├── pages/                 # Page components
│   │   │   ├── Home.js           # Homepage with car listings
│   │   │   ├── Home.css
│   │   │   ├── CarDetails.js     # Individual car details & order form
│   │   │   ├── CarDetails.css
│   │   │   │
│   │   │   └── admin/            # Admin pages
│   │   │       ├── AdminLogin.js        # Admin authentication
│   │   │       ├── AdminLogin.css
│   │   │       ├── AdminDashboard.js    # Main admin dashboard
│   │   │       ├── AdminDashboard.css
│   │   │       ├── AddCar.js           # Add new car form
│   │   │       ├── EditCar.js          # Edit existing car
│   │   │       ├── AdminForms.css      # Shared form styles
│   │   │       ├── Orders.js           # View & manage orders
│   │   │       ├── Reviews.js          # Moderate reviews
│   │   │       └── AdminTables.css     # Shared table styles
│   │   │
│   │   ├── App.js                # Main app component with routing
│   │   ├── App.css              # Global app styles
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global CSS reset & base styles
│   │
│   └── package.json             # Frontend dependencies
│
├── server/                       # Node.js Backend Application
│   ├── middleware/              # Express middleware
│   │   ├── auth.js             # JWT authentication middleware
│   │   └── upload.js           # Multer file upload configuration
│   │
│   ├── models/                  # Mongoose database models
│   │   ├── Admin.js            # Admin user schema
│   │   ├── Car.js              # Car schema
│   │   ├── Order.js            # Order schema
│   │   └── Review.js           # Review schema
│   │
│   ├── routes/                  # Express API routes
│   │   ├── auth.js             # Authentication endpoints
│   │   ├── cars.js             # Car CRUD endpoints
│   │   ├── orders.js           # Order management endpoints
│   │   └── reviews.js          # Review management endpoints
│   │
│   ├── utils/                   # Utility functions
│   │   └── email.js            # Email notification service
│   │
│   └── index.js                # Server entry point
│
├── uploads/                     # Car images storage (created on setup)
│
├── .env                         # Environment variables (create from .env.example)
├── .env.example                 # Environment template
├── .gitignore                  # Git ignore rules
├── package.json                # Backend dependencies & scripts
├── README.md                   # Detailed documentation
├── QUICKSTART.md              # Quick setup guide
├── PROJECT_STRUCTURE.md       # This file
├── setup.ps1                  # Automated setup script
└── create-admin.ps1           # Admin account creation script
```

## 🗄️ Database Schema

### Admin
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  role: String (default: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### Car
```javascript
{
  brand: String,
  model: String,
  year: Number,
  price: Number,
  description: String,
  colors: [String],
  images: [String],
  features: [String],
  transmission: String (Automatic/Manual),
  fuelType: String (Petrol/Diesel/Electric/Hybrid),
  mileage: String,
  stock: Number,
  isAvailable: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  car: ObjectId (ref: Car),
  customerName: String,
  email: String,
  phone: String,
  selectedColor: String,
  status: String (pending/confirmed/processing/completed/cancelled),
  notes: String,
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Review
```javascript
{
  car: ObjectId (ref: Car),
  customerName: String,
  email: String,
  rating: Number (1-5),
  comment: String,
  isApproved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new admin
- `POST /login` - Admin login
- `GET /verify` - Verify JWT token

### Cars (`/api/cars`)
- `GET /` - Get all available cars (public)
- `GET /:id` - Get single car (public)
- `POST /` - Create car (admin, with image upload)
- `PUT /:id` - Update car (admin)
- `DELETE /:id` - Delete car (admin)

### Orders (`/api/orders`)
- `POST /` - Create order (public, sends emails)
- `GET /` - Get all orders (admin)
- `GET /:id` - Get single order (admin)
- `PATCH /:id/status` - Update order status (admin)
- `DELETE /:id` - Delete order (admin)

### Reviews (`/api/reviews`)
- `GET /` - Get approved reviews (public)
- `GET /car/:carId` - Get reviews for specific car (public)
- `POST /` - Submit review (public)
- `GET /admin/all` - Get all reviews (admin)
- `PATCH /:id/approve` - Approve review (admin)
- `DELETE /:id` - Delete review (admin)

## 🎨 Frontend Routes

### Public Routes
- `/` - Homepage (car listings)
- `/car/:id` - Car details, order & review forms
- `/admin/login` - Admin login page

### Protected Admin Routes (require authentication)
- `/admin/dashboard` - Admin dashboard with stats
- `/admin/add-car` - Add new car form
- `/admin/edit-car/:id` - Edit car form
- `/admin/orders` - View & manage orders
- `/admin/reviews` - Moderate reviews

## 🔧 Key Technologies

### Frontend
- **React 18** - UI framework
- **React Router DOM 6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Nodemailer** - Email service

## 📧 Email Notifications

The system sends automatic emails for:

1. **New Order (to Admin)**
   - Triggered when customer places order
   - Contains order details and customer info
   - Sent to `ADMIN_EMAIL` from .env

2. **Order Confirmation (to Customer)**
   - Triggered when customer places order
   - Contains order summary and reference number
   - Sent to customer's email address

## 🔐 Security Features

- JWT-based authentication
- Bcrypt password hashing (10 salt rounds)
- Protected admin routes
- File upload validation (type & size)
- CORS enabled
- Environment variable protection
- Input validation on forms

## 🎯 Key Features

### Customer Features
1. Browse available cars
2. View detailed car information with images
3. Select preferred car color
4. Place orders with contact information
5. Add additional notes to orders
6. Submit reviews with ratings
7. View approved reviews

### Admin Features
1. Secure login system
2. Dashboard with key statistics
3. Add/Edit/Delete cars
4. Upload multiple car images
5. Manage car inventory
6. View all customer orders
7. Update order status
8. Approve/Reject reviews
9. Receive email notifications

## 🚀 Development Workflow

1. **Backend Development** (`npm run server`)
   - Runs on port 5000
   - Hot reload not included (use nodemon for development)

2. **Frontend Development** (`cd client && npm start`)
   - Runs on port 3000
   - Hot reload enabled
   - Proxies API requests to backend

3. **Full Stack** (`npm run dev`)
   - Runs both servers concurrently
   - Best for development

## 📝 Environment Variables

Required in `.env`:
```env
MONGODB_URI          # MongoDB connection string
PORT                 # Server port (5000)
JWT_SECRET          # Secret key for JWT
EMAIL_USER          # Gmail address
EMAIL_PASS          # Gmail app password
ADMIN_EMAIL         # Admin notification email
CLIENT_URL          # Frontend URL (http://localhost:3000)
```

## 🧪 Testing the Application

1. **Add a Car** (Admin)
   - Login as admin
   - Navigate to Add Car
   - Fill form and upload images
   - Submit

2. **Place an Order** (Customer)
   - Visit homepage
   - Click on a car
   - Fill order form
   - Submit
   - Check emails (admin & customer)

3. **Submit a Review** (Customer)
   - View car details
   - Scroll to reviews section
   - Fill review form
   - Submit

4. **Manage Orders** (Admin)
   - Login and go to Orders
   - View order details
   - Update status

5. **Moderate Reviews** (Admin)
   - Login and go to Reviews
   - Approve or delete reviews

## 📦 Deployment Considerations

### Frontend (React)
- Build: `cd client && npm run build`
- Deploy to: Vercel, Netlify, or static hosting
- Update API URL in production

### Backend (Node.js)
- Deploy to: Heroku, Railway, Render, or VPS
- Set environment variables
- Ensure MongoDB is accessible
- Configure CORS for production domain

### Database (MongoDB)
- Use MongoDB Atlas for production
- Enable IP whitelist
- Use strong credentials
- Regular backups

### File Storage
- For production, consider:
  - AWS S3
  - Cloudinary
  - Azure Blob Storage
- Update upload middleware accordingly

## 🔄 Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Customer authentication & profiles
- Order tracking system
- Advanced search & filters
- Wishlist functionality
- Comparison feature
- Sales analytics & reports
- Multi-language support
- Real-time chat support
- Social media integration
- SEO optimization
- Mobile app (React Native)

## 📞 Support

For issues or questions:
1. Check documentation
2. Review troubleshooting section
3. Check console for errors
4. Verify environment variables
5. Ensure all services are running

## 📄 License

MIT License - Free to use for learning and commercial purposes.
