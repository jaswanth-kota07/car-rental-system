import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Car, Plus, Trash2, Edit, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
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

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this vehicle?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/vehicles/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setVehicles(vehicles.filter(v => v._id !== id));
    } catch (error) {
      alert('Failed to delete vehicle');
    }
  };

  const filteredVehicles = vehicles.filter(v => 
    v.name.toLowerCase().includes(search.toLowerCase()) || 
    v.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Fleet Management</h1>
          <p className="text-gray-500">Monitor and manage your vehicle collection.</p>
        </div>
        <Link 
          to="/admin/add-vehicle" 
          className="btn-primary flex items-center gap-2 px-6 py-3"
        >
          <Plus size={20} /> Add New Vehicle
        </Link>
      </div>

      <div className="glass-card mb-8 p-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search vehicles by name or type..." 
            className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="glass-card p-20 text-center animate-pulse">Loading fleet...</div>
        ) : (
          filteredVehicles.map((vehicle) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={vehicle._id} 
              className="glass-card p-4 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6 flex-1 w-full">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-20 h-20 rounded-xl object-cover bg-primary/10"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest bg-primary/20 text-primary border border-primary/20">
                      {vehicle.type}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest ${
                      vehicle.availability ? 'bg-green-500/20 text-green-500 border border-green-500/20' : 'bg-red-500/20 text-red-500 border border-red-500/20'
                    }`}>
                      {vehicle.availability ? 'Available' : 'Booked'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">{vehicle.name}</h3>
                  <p className="text-sm text-gray-500">${vehicle.pricePerDay} / day</p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <button 
                  onClick={() => navigate(`/vehicle/${vehicle._id}`)}
                  className="flex-1 md:flex-none px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
                >
                  View
                </button>
                <button 
                  onClick={() => handleDelete(vehicle._id)}
                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))
        )}
        {!loading && filteredVehicles.length === 0 && (
          <div className="glass-card p-20 text-center text-gray-500 italic">
            No vehicles found in the fleet.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
