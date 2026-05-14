import { Users, Gauge, Fuel, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const VehicleCard = ({ vehicle, onBook }) => {
  const isAvailable = vehicle.availability !== false; // Only disable if explicitly false

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-card overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute top-3 left-3 z-10 flex gap-2">
          <span className="px-2 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-300">
            {vehicle.type}
          </span>
          {!isAvailable && (
            <span className="px-2 py-1 rounded-md bg-red-500/80 backdrop-blur-md border border-red-500/50 text-[10px] font-bold uppercase tracking-widest text-white">
              Out of Service
            </span>
          )}
        </div>
        <img 
          src={vehicle.image || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1000'} 
          alt={vehicle.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-6">
        <div className="mb-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1">{vehicle.brand || 'Premium'}</p>
          <h3 className="text-xl font-bold">{vehicle.name}</h3>
        </div>

        <div className="flex items-center gap-4 text-gray-400 text-xs mb-6">
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-primary" />
            <span>{vehicle.specifications?.seats || 5}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={14} className="text-primary" />
            <span>{vehicle.specifications?.transmission || 'Auto'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={14} className="text-primary" />
            <span>{vehicle.specifications?.fuelType || 'Petrol'}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div>
            <span className="text-2xl font-bold">${vehicle.pricePerDay}</span>
            <span className="text-gray-500 text-xs ml-1">/ day</span>
          </div>
          <button 
            disabled={!isAvailable}
            onClick={() => onBook(vehicle)}
            className={`p-2.5 rounded-xl transition-all ${
              isAvailable 
                ? 'btn-primary' 
                : 'bg-red-500/10 text-red-500 cursor-not-allowed border border-red-500/20'
            }`}
          >
            {isAvailable ? <ArrowUpRight size={20} /> : <span className="text-[10px] font-bold uppercase tracking-widest px-2">Unavailable</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default VehicleCard;
