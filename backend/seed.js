const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Vehicle = require('./models/Vehicle');

dotenv.config();

const vehicles = [
  {
    name: 'Storm Surge',
    brand: 'Tesla',
    type: 'Electric',
    pricePerDay: 480,
    description: 'The ultimate electric performance experience. Dual motor AWD, Ludicrous mode, and autopilot capabilities.',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=2071',
    specifications: {
      seats: 5,
      transmission: 'Automatic',
      fuelType: 'Electric'
    }
  },
  {
    name: 'Trail Beast',
    brand: 'Range Rover',
    type: 'SUV',
    pricePerDay: 540,
    description: 'Unmatched off-road capability combined with peak luxury. Perfect for weekend getaways.',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=2070',
    specifications: {
      seats: 7,
      transmission: 'Automatic',
      fuelType: 'Diesel'
    }
  },
  {
    name: 'Vortex GT',
    brand: 'Lamborghini',
    type: 'Supercar',
    pricePerDay: 650,
    description: 'Raw power and aerodynamic perfection. Experience the thrill of a V12 engine.',
    image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf048?auto=format&fit=crop&q=80&w=2000',
    specifications: {
      seats: 2,
      transmission: 'Automatic',
      fuelType: 'Petrol'
    }
  },
  {
    name: 'Nebula S',
    brand: 'Mercedes',
    type: 'Luxury',
    pricePerDay: 420,
    description: 'The gold standard of luxury sedans. Smooth ride, advanced tech, and prestige.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2070',
    specifications: {
      seats: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol'
    }
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/car-rental');
    console.log('Connected to MongoDB for seeding...');

    await Vehicle.deleteMany();
    console.log('Cleared existing vehicles.');

    await Vehicle.insertMany(vehicles);
    console.log('Seeded initial vehicles.');

    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
