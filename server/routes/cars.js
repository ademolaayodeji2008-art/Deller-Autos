const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const authMiddleware = require('../middleware/auth');

// Try to use Cloudinary, fallback to local upload if not available
let upload;
try {
  upload = require('../middleware/cloudinaryUpload');
  console.log('✓ Using Cloudinary for uploads');
} catch (error) {
  console.log('⚠ Cloudinary not available, using local upload');
  upload = require('../middleware/upload');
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

    // Get uploaded image URLs (Cloudinary returns full URL in file.path, local returns filename)
    const images = req.files ? req.files.map(file => {
      return file.path && file.path.startsWith('http') ? file.path : `/uploads/${file.filename}`;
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
        return file.path && file.path.startsWith('http') ? file.path : `/uploads/${file.filename}`;
      });
      updateData.images = newImages;
    }

    const car = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json({ message: 'Car updated successfully', car });
  } catch (error) {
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
