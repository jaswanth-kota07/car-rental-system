import { useState, useEffect } from 'react';
import axios from 'axios';
import VehicleCard from '../components/VehicleCard';
import { Filter, Search, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Fleet = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All types');
  const [maxPrice, setMaxPrice] = useState(2000);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/vehicles');
        setVehicles(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching vehicles', error);
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = type === 'All types' || v.type === type;
    const matchesPrice = v.pricePerDay <= maxPrice;
    return matchesSearch && matchesType && matchesPrice;
  });

  const handleBook = (vehicle) => {
    navigate(`/vehicle/${vehicle._id}`);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Our Fleet</p>
        <h1 className="text-5xl font-bold mb-4">Choose Your Drive</h1>
        <p className="text-gray-500">Browse {filteredVehicles.length} performance and luxury vehicles.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-72 space-y-8">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-primary" /> Filters
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={14} />
                  <input 
                    type="text" 
                    placeholder="Brand, name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/20 border border-white/5 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Type</label>
                <div className="relative">
                  <select 
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-black/20 border border-white/5 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
                  >
                    <option>All types</option>
                    <option>Supercar</option>
                    <option>SUV</option>
                    <option>Electric</option>
                    <option>Luxury</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Max Price</label>
                  <span className="text-xs font-bold text-primary">${maxPrice}/day</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="2000" 
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-primary bg-white/5 h-1.5 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="flex-grow">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="glass-card h-[400px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVehicles.map(v => (
                <VehicleCard key={v._id} vehicle={v} onBook={handleBook} />
              ))}
              {filteredVehicles.length === 0 && (
                <div className="col-span-full py-20 text-center glass-card">
                  <p className="text-gray-500 italic">No vehicles found matching your criteria.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Fleet;
