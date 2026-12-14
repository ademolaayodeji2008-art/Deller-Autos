const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const authMiddleware = require('../middleware/auth');
const fs = require('fs');
const path = require('path');

// Try to use Cloudinary, fallback to local upload if not available
let upload;
let isCloudinary = false;

// Check if cloudinaryUpload.js exists and cloudinary packages are installed
try {
  const cloudinaryPath = path.join(__dirname, '../middleware/cloudinaryUpload.js');
  if (fs.existsSync(cloudinaryPath)) {
    // Try to load cloudinary package first
    require('cloudinary');
    require('multer-storage-cloudinary');
    
    // If packages exist, use cloudinary upload
    upload = require('../middleware/cloudinaryUpload');
    isCloudinary = true;
    console.log('✓ Using Cloudinary for uploads');
  } else {
    throw new Error('Cloudinary middleware not found');
  }
} catch (error) {
  console.log('⚠ Cloudinary not available:', error.message);
  console.log('Using local upload instead');
  upload = require('../middleware/upload');
  isCloudinary = false;
}

// Get all cars (public)
router.get('/', async (req, res) => {
  try {
    const cars = await Car.find({ isAvailable: true }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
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
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create car (admin only)
router.post('/', authMiddleware, upload.array('images', 5), async (req, res) => {
  try {
    console.log('Creating car - Request body:', req.body);
    console.log('Files uploaded:', req.files?.length || 0);
    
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

    // Get uploaded image URLs (handle both Cloudinary and local)
    const images = req.files ? req.files.map(file => {
      // Cloudinary returns full URL in file.path
      if (isCloudinary && file.path && file.path.startsWith('http')) {
        return file.path;
      }
      // Local upload returns filename
      return `/uploads/${file.filename}`;
    }) : [];
    
    console.log('Parsed colors:', colors);
    console.log('Parsed features:', features);

    const car = new Car({
      brand,
      model,
      year,
      price,
      description,
      colors: JSON.parse(colors), // Parse colors array from string
      images,
      features: features ? JSON.parse(features) : [],
      transmission,
      fuelType,
      mileage,
      stock
    });

    await car.save();
    console.log('✓ Car created successfully:', car._id);
    res.status(201).json({ message: 'Car created successfully', car });
  } catch (error) {
    console.error('Error creating car:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update car (admin only)
router.put('/:id', authMiddleware, upload.array('images', 5), async (req, res) => {
  try {
    console.log('=== UPDATING CAR ===');
    console.log('Car ID:', req.params.id);
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('Files uploaded:', req.files?.length || 0);
    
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

    // Add new images if uploaded (handle both Cloudinary and local)
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => {
        // Cloudinary returns full URL in file.path
        if (isCloudinary && file.path && file.path.startsWith('http')) {
          return file.path;
        }
        // Local upload returns filename
        return `/uploads/${file.filename}`;
      });
      updateData.images = newImages;
      console.log('New images:', JSON.stringify(newImages));
    }

    console.log('Update data:', JSON.stringify(updateData, null, 2));
    const car = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!car) {
      console.log('ERROR: Car not found:', req.params.id);
      return res.status(404).json({ message: 'Car not found' });
    }

    console.log('SUCCESS: Car updated:', car._id);
    res.json({ message: 'Car updated successfully', car });
  } catch (error) {
    console.error('ERROR updating car:', error.message);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete car (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
