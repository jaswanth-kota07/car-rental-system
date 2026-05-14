import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CreditCard, ShieldCheck, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { vehicle, startDate, endDate, totalPrice } = location.state || {};
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!vehicle) {
    return <div className="pt-32 text-center text-gray-500">No booking details found.</div>;
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mock payment delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const bookingData = {
        vehicleId: vehicle._id,
        startDate,
        endDate,
        totalPrice
      };

      await axios.post('http://localhost:5000/api/bookings', bookingData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      alert(error.response?.data?.message || 'Payment processing failed');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-gray-500">Redirecting to your dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Payment Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <CreditCard className="text-primary" /> Payment Method
          </h3>

          <form onSubmit={handlePayment} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Payment Method</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Visa', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png' },
                  { name: 'Mastercard', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
                  { name: 'PayPal', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' }
                ].map((method) => (
                  <label key={method.name} className="cursor-pointer">
                    <input type="radio" name="paymentMethod" className="peer hidden" defaultChecked={method.name === 'Visa'} />
                    <div className="bg-black/20 border border-white/5 peer-checked:border-primary/50 peer-checked:bg-primary/5 rounded-xl py-3 flex items-center justify-center transition-all h-14">
                      <img src={method.logo} alt={method.name} className={`object-contain ${method.name === 'Visa' ? 'h-4 opacity-70 grayscale peer-checked:grayscale-0 peer-checked:opacity-100' : 'h-6 opacity-70 grayscale peer-checked:grayscale-0 peer-checked:opacity-100'}`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Card Number</label>
              <input type="text" placeholder="**** **** **** ****" className="input-field" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Expiry</label>
                <input type="text" placeholder="MM/YY" className="input-field" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">CVV</label>
                <input type="text" placeholder="***" className="input-field" required />
              </div>
            </div>

            <button 
              disabled={loading}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <> <Loader2 size={20} className="animate-spin" /> Processing... </>
              ) : (
                `Pay $${totalPrice}`
              )}
            </button>

            <div className="flex items-center gap-2 justify-center text-[10px] text-gray-500 uppercase tracking-widest mt-4">
              <ShieldCheck size={12} className="text-green-500" /> End-to-end encrypted
            </div>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <div className="glass-card p-6">
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs text-gray-500">Order Summary</h4>
            <div className="flex gap-4 mb-6">
              <img src={vehicle.image} className="w-20 h-20 rounded-lg object-cover" alt="" />
              <div>
                <p className="font-bold">{vehicle.name}</p>
                <p className="text-xs text-gray-500">{vehicle.type}</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Dates</span>
                <span>{startDate} to {endDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Rate</span>
                <span>${vehicle.pricePerDay} / day</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-white/5 font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${totalPrice}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
