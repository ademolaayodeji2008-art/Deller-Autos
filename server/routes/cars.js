const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Setup Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'deller-autos',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1200, height: 900, crop: 'limit' }]
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Get all cars (public)
router.get('/', async (req, res) => {
  try {
    const cars = await Car.find({ isAvailable: true }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single car (public)
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    console.error('Error fetching car:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create car (admin only)
router.post('/', authMiddleware, upload.array('images', 5), async (req, res) => {
  try {
    console.log('=== CREATE CAR REQUEST ===');
    console.log('Body:', req.body);
    console.log('Files:', req.files?.length || 0);
    
    const {
      brand,
      model,
      year,
      price,
      description,
      colors,
      features,
      transmission,
      fuelType,
      mileage,
      stock
    } = req.body;

    // Get image URLs from Cloudinary
    const images = req.files ? req.files.map(file => file.path) : [];
    console.log('Images:', images);

    const car = new Car({
      brand,
      model,
      year,
      price,
      description,
      colors: JSON.parse(colors),
      images,
      features: features ? JSON.parse(features) : [],
      transmission,
      fuelType,
      mileage,
      stock
    });

    await car.save();
    console.log('✓ Car created:', car._id);
    res.status(201).json({ message: 'Car created successfully', car });
  } catch (error) {
    console.error('ERROR creating car:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update car (admin only)
router.put('/:id', authMiddleware, upload.array('images', 5), async (req, res) => {
  try {
    console.log('=== UPDATE CAR REQUEST ===');
    console.log('Car ID:', req.params.id);
    console.log('Body:', req.body);
    console.log('Files:', req.files?.length || 0);
    
    const {
      brand,
      model,
      year,
      price,
      description,
      colors,
      features,
      transmission,
      fuelType,
      mileage,
      stock,
      isAvailable
    } = req.body;

    const updateData = {
      brand,
      model,
      year,
      price,
      description,
      colors: typeof colors === 'string' ? JSON.parse(colors) : colors,
      features: features ? (typeof features === 'string' ? JSON.parse(features) : features) : [],
      transmission,
      fuelType,
      mileage,
      stock,
      isAvailable
    };

    // If new images uploaded, replace old ones
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => file.path);
      console.log('New images:', updateData.images);
    }

    const car = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!car) {
      console.log('ERROR: Car not found');
      return res.status(404).json({ message: 'Car not found' });
    }

    console.log('✓ Car updated:', car._id);
    res.json({ message: 'Car updated successfully', car });
  } catch (error) {
    console.error('ERROR updating car:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete car (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    console.log('=== DELETE CAR REQUEST ===');
    console.log('Car ID:', req.params.id);
    
    const car = await Car.findByIdAndDelete(req.params.id);
    
    if (!car) {
      console.log('ERROR: Car not found');
      return res.status(404).json({ message: 'Car not found' });
    }

    // Delete images from Cloudinary
    if (car.images && car.images.length > 0) {
      for (const imageUrl of car.images) {
        try {
          // Extract public_id from Cloudinary URL
          const urlParts = imageUrl.split('/');
          const filename = urlParts[urlParts.length - 1];
          const publicId = `deller-autos/${filename.split('.')[0]}`;
          await cloudinary.uploader.destroy(publicId);
          console.log('✓ Deleted image:', publicId);
        } catch (err) {
          console.log('Warning: Could not delete image:', err.message);
        }
      }
    }

    console.log('✓ Car deleted:', req.params.id);
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    console.error('ERROR deleting car:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
