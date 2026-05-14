const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g., SUV, Supercar, Electric
  pricePerDay: { type: Number, required: true },
  availability: { type: Boolean, default: true },
  description: { type: String, required: true },
  image: { type: String }, // URL to car image
  specifications: {
    seats: { type: Number },
    transmission: { type: String, enum: ['Manual', 'Automatic'] },
    fuelType: { type: String },
  }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
