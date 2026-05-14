const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const { protect, admin } = require('../middleware/auth');

// @desc    Get all vehicles
// @route   GET /api/vehicles
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({});
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Add a vehicle
// @route   POST /api/vehicles
router.post('/', protect, admin, async (req, res) => {
  const { name, type, pricePerDay, description, image, specifications } = req.body;

  try {
    const vehicle = new Vehicle({
      name,
      type,
      pricePerDay,
      description,
      image,
      specifications,
    });

    const createdVehicle = await vehicle.save();
    res.status(201).json(createdVehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      vehicle.name = req.body.name || vehicle.name;
      vehicle.type = req.body.type || vehicle.type;
      vehicle.pricePerDay = req.body.pricePerDay || vehicle.pricePerDay;
      vehicle.description = req.body.description || vehicle.description;
      vehicle.image = req.body.image || vehicle.image;
      vehicle.specifications = req.body.specifications || vehicle.specifications;
      vehicle.availability = req.body.availability !== undefined ? req.body.availability : vehicle.availability;

      const updatedVehicle = await vehicle.save();
      res.json(updatedVehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      await vehicle.deleteOne();
      res.json({ message: 'Vehicle removed' });
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
