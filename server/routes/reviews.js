const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Car = require('../models/Car');
const authMiddleware = require('../middleware/auth');

// Get all approved reviews (public)
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ isApproved: true })
      .populate('car')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get reviews for a specific car (public)
router.get('/car/:carId', async (req, res) => {
  try {
    const reviews = await Review.find({
      car: req.params.carId,
      isApproved: true
    }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create review (public)
router.post('/', async (req, res) => {
  try {
    const { carId, customerName, email, rating, comment } = req.body;

    // Validate car exists
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    const review = new Review({
      car: carId,
      customerName,
      email,
      rating,
      comment
    });

    await review.save();

    res.status(201).json({
      message: 'Review submitted successfully. It will be visible after admin approval.',
      review
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all reviews including pending (admin only)
router.get('/admin/all', authMiddleware, async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('car')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Approve review (admin only)
router.patch('/:id/approve', authMiddleware, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).populate('car');

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json({ message: 'Review approved', review });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete review (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
