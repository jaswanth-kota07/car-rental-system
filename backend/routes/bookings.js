const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const { protect, admin } = require('../middleware/auth');

// @desc    Get booked dates for a vehicle
// @route   GET /api/bookings/vehicle/:vehicleId
router.get('/vehicle/:vehicleId', async (req, res) => {
  try {
    const bookings = await Booking.find({ 
      vehicleId: req.params.vehicleId,
      status: { $in: ['confirmed', 'pending'] }
    }).select('startDate endDate');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create new booking
// @route   POST /api/bookings
router.post('/', protect, async (req, res) => {
  const { vehicleId, startDate, endDate, totalPrice } = req.body;

  try {
    const vehicle = await Vehicle.findById(vehicleId);

    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    // Check for date overlaps and past dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Normalize today to start of day for comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startNormalized = new Date(start);
    startNormalized.setHours(0, 0, 0, 0);

    if (startNormalized < today) {
      return res.status(400).json({ message: 'Cannot book for a past date' });
    }

    const overlappingBookings = await Booking.find({
      vehicleId,
      status: { $in: ['confirmed', 'pending'] },
      $or: [
        { startDate: { $lte: end }, endDate: { $gte: start } }
      ]
    });

    if (overlappingBookings.length > 0) {
      return res.status(400).json({ message: 'Vehicle is already booked for these dates' });
    }

    const booking = new Booking({
      userId: req.user._id,
      vehicleId,
      startDate,
      endDate,
      totalPrice,
      status: 'confirmed' // Automatically confirm payment
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get current user's bookings
// @route   GET /api/bookings/me
router.get('/me', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate('vehicleId');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
router.get('/', protect, admin, async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('userId', 'name email').populate('vehicleId');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update booking status (Admin)
// @route   PUT /api/bookings/:id/status
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = req.body.status || booking.status;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
