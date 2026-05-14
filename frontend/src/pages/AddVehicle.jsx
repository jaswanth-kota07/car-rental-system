import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Car, DollarSign, Image as ImageIcon, Type, Info, Check, Loader2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const AddVehicle = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Luxury',
    pricePerDay: '',
    description: '',
    image: '',
    specifications: {
      seats: 5,
      transmission: 'Automatic',
      fuelType: 'Petrol'
    }
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: { ...formData[parent], [child]: value }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/vehicles', formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      navigate('/fleet');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add vehicle');
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Add New Vehicle</h1>
          <p className="text-gray-500 text-sm font-medium">Fill in the details to add a new car to the fleet.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1 flex items-center gap-2">
                <Car size={12} className="text-primary" /> Vehicle Name
              </label>
              <input 
                type="text" 
                name="name" 
                placeholder="e.g. Porsche 911 GT3" 
                className="input-field" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1 flex items-center gap-2">
                <Type size={12} className="text-primary" /> Vehicle Type
              </label>
              <select 
                name="type" 
                className="input-field appearance-none" 
                value={formData.type}
                onChange={handleChange}
              >
                <option>Supercar</option>
                <option>SUV</option>
                <option>Electric</option>
                <option>Luxury</option>
                <option>Sports</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1 flex items-center gap-2">
                <DollarSign size={12} className="text-primary" /> Price Per Day ($)
              </label>
              <input 
                type="number" 
                name="pricePerDay" 
                placeholder="0" 
                className="input-field" 
                value={formData.pricePerDay}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1 flex items-center gap-2">
                <ImageIcon size={12} className="text-primary" /> Image URL
              </label>
              <input 
                type="text" 
                name="image" 
                placeholder="https://..." 
                className="input-field" 
                value={formData.image}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1 flex items-center gap-2">
              <Info size={12} className="text-primary" /> Description
            </label>
            <textarea 
              name="description" 
              rows="4" 
              placeholder="Tell something about this vehicle..." 
              className="input-field resize-none" 
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="pt-6 border-t border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Seats</label>
                <input 
                  type="number" 
                  name="specifications.seats" 
                  className="input-field" 
                  value={formData.specifications.seats}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Transmission</label>
                <select 
                  name="specifications.transmission" 
                  className="input-field appearance-none" 
                  value={formData.specifications.transmission}
                  onChange={handleChange}
                >
                  <option>Automatic</option>
                  <option>Manual</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Fuel Type</label>
                <input 
                  type="text" 
                  name="specifications.fuelType" 
                  placeholder="e.g. Petrol" 
                  className="input-field" 
                  value={formData.specifications.fuelType}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full py-4 flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <> <Loader2 size={20} className="animate-spin" /> Adding Vehicle... </>
            ) : (
              <> <Check size={20} /> Register Vehicle </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddVehicle;
