const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Car = require('../models/Car');
const authMiddleware = require('../middleware/auth');
const { sendOrderNotification, sendOrderConfirmation } = require('../utils/email');

// Create order (public)
router.post('/', async (req, res) => {
  try {
    const { carId, customerName, email, phone, selectedColor, notes } = req.body;

    // Validate car exists
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // Check if selected color is available
    if (!car.colors.includes(selectedColor)) {
      return res.status(400).json({ message: 'Selected color not available' });
    }

    // Check stock
    if (car.stock < 1) {
      return res.status(400).json({ message: 'Car is out of stock' });
    }

    const order = new Order({
      car: carId,
      customerName,
      email,
      phone,
      selectedColor,
      notes,
      totalPrice: car.price
    });

    await order.save();

    // Update car stock
    car.stock -= 1;
    if (car.stock === 0) {
      car.isAvailable = false;
    }
    await car.save();

    // Populate car details for email
    await order.populate('car');

    // Send email notifications
    await sendOrderNotification(order, car);
    await sendOrderConfirmation(order, car);

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all orders (admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('car')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single order (admin only)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('car');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update order status (admin only)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('car');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete order (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
