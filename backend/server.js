const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes Placeholder
app.get('/', (req, res) => {
  res.send('Car Rental API is running...');
});

// Auth Routes
app.use('/api/auth', require('./routes/auth'));
// Vehicle Routes
app.use('/api/vehicles', require('./routes/vehicles'));
// Booking Routes
app.use('/api/bookings', require('./routes/bookings'));

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/car-rental')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
