import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, Users, Gauge, Fuel, Shield, CreditCard, ArrowLeft, Star, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [startDate, setStartDate] = useState('');
  const [duration, setDuration] = useState(1);
  const [endDate, setEndDate] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  
  const [bookedDates, setBookedDates] = useState([]);
  const [isOverlapping, setIsOverlapping] = useState(false);

  useEffect(() => {
    const fetchVehicleAndBookings = async () => {
      try {
        const { data: vehiclesData } = await axios.get(`http://localhost:5000/api/vehicles`);
        const found = vehiclesData.find(v => v._id === id);
        setVehicle(found);

        const { data: bookingsData } = await axios.get(`http://localhost:5000/api/bookings/vehicle/${id}`);
        setBookedDates(bookingsData);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data', error);
        setLoading(false);
      }
    };
    fetchVehicleAndBookings();
  }, [id]);

  useEffect(() => {
    if (startDate && duration > 0) {
      const start = new Date(startDate);
      const end = new Date(start);
      end.setDate(start.getDate() + parseInt(duration));
      
      setEndDate(end.toISOString().split('T')[0]);
      
      if (vehicle) {
        setTotalPrice(duration * vehicle.pricePerDay);
      }

      // Check overlaps
      let overlap = false;
      for (let booking of bookedDates) {
        const bStart = new Date(booking.startDate);
        const bEnd = new Date(booking.endDate);
        if (start <= bEnd && end >= bStart) {
          overlap = true;
          break;
        }
      }
      setIsOverlapping(overlap);
    }
  }, [startDate, duration, vehicle, bookedDates]);

  const handleProceedToPayment = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!startDate || duration < 1) {
      alert('Please select a start date and duration');
      return;
    }
    if (isOverlapping) {
      return; // Disabled button should prevent this, but just in case
    }
    navigate('/payment', { 
      state: { 
        vehicle, 
        startDate, 
        endDate, 
        totalPrice 
      } 
    });
  };

  if (loading) return <div className="pt-32 text-center text-gray-500">Loading details...</div>;
  if (!vehicle) return <div className="pt-32 text-center text-gray-500">Vehicle not found</div>;

  const isPermanentlyUnavailable = vehicle.availability === false;
  const isButtonDisabled = isPermanentlyUnavailable || isOverlapping || !startDate || duration < 1;

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate('/fleet')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={18} /> Back to Fleet
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="rounded-3xl overflow-hidden glass-card mb-8">
            <img 
              src={vehicle.image} 
              alt={vehicle.name} 
              className="w-full aspect-video object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-2">
                <Star size={12} fill="currentColor" /> Premium Choice
              </div>
              <h1 className="text-4xl font-bold mb-4">{vehicle.name}</h1>
              <p className="text-gray-400 leading-relaxed">{vehicle.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card p-4 text-center">
                <Users size={20} className="mx-auto mb-2 text-primary" />
                <p className="text-xs text-gray-500 uppercase font-bold">Seats</p>
                <p className="font-bold">{vehicle.specifications?.seats || 5}</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Gauge size={20} className="mx-auto mb-2 text-primary" />
                <p className="text-xs text-gray-500 uppercase font-bold">Trans.</p>
                <p className="font-bold">{vehicle.specifications?.transmission || 'Auto'}</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Fuel size={20} className="mx-auto mb-2 text-primary" />
                <p className="text-xs text-gray-500 uppercase font-bold">Fuel</p>
                <p className="font-bold">{vehicle.specifications?.fuelType || 'Electric'}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Booking Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="glass-card p-8 sticky top-32">
            <h3 className="text-2xl font-bold mb-6">Reservation Details</h3>
            
            <div className="space-y-6">
              {isPermanentlyUnavailable && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-center gap-3 mb-6">
                  <AlertCircle size={20} />
                  <span className="text-sm font-medium">This vehicle is currently out of service.</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Start Date</label>
                  <input 
                    type="date" 
                    value={startDate}
                    min={(() => {
                      const today = new Date();
                      const yyyy = today.getFullYear();
                      const mm = String(today.getMonth() + 1).padStart(2, '0');
                      const dd = String(today.getDate()).padStart(2, '0');
                      return `${yyyy}-${mm}-${dd}`;
                    })()}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="input-field"
                    disabled={isPermanentlyUnavailable}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Duration (Days)</label>
                  <input 
                    type="number" 
                    value={duration}
                    min="1"
                    onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                    className="input-field"
                    disabled={isPermanentlyUnavailable}
                  />
                </div>
              </div>

              {isOverlapping && (
                <div className="bg-orange-500/10 border border-orange-500/20 text-orange-500 p-3 rounded-lg flex items-center gap-2 mt-2">
                  <AlertCircle size={16} />
                  <span className="text-xs font-bold">Dates overlap with an existing booking.</span>
                </div>
              )}

              <div className="pt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center text-gray-400">
                  <span>Price per day</span>
                  <span className="text-white font-bold">${vehicle.pricePerDay}</span>
                </div>
                {startDate && duration > 0 && (
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Return Date</span>
                    <span className="text-white">{endDate}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                  <span className="text-lg font-bold">Total Price</span>
                  <span className="text-2xl font-bold text-primary">${totalPrice}</span>
                </div>
              </div>

              <button 
                disabled={isButtonDisabled}
                onClick={handleProceedToPayment}
                className={`w-full py-4 flex items-center justify-center gap-3 mt-4 rounded-xl transition-all ${
                  !isButtonDisabled
                    ? 'btn-primary' 
                    : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/5'
                }`}
              >
                {!isPermanentlyUnavailable ? (
                  <> <CreditCard size={20} /> Proceed to Payment </>
                ) : (
                  'Out of Service'
                )}
              </button>

              <div className="flex items-center gap-2 justify-center text-[10px] text-gray-500 uppercase tracking-widest mt-4">
                <Shield size={12} /> Secure Booking Guarantee
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VehicleDetails;
