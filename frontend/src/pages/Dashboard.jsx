import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, Car, Clock, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const endpoint = user.role === 'admin' ? '/api/bookings' : '/api/bookings/me';
        const { data } = await axios.get(`http://localhost:5000${endpoint}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setBookings(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching bookings', error);
        setLoading(false);
      }
    };
    if (user) fetchBookings();
  }, [user]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
    } catch (error) {
      alert('Failed to update status');
    }
  };

  if (!user) return <div className="pt-32 text-center text-gray-500">Please login to view dashboard</div>;

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">
          {user.role === 'admin' ? 'Admin Control Center' : 'Your Bookings'}
        </h1>
        <p className="text-gray-500">Manage and track your rental records.</p>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <div className="glass-card p-20 text-center animate-pulse">Loading bookings...</div>
        ) : (
          bookings.map((booking) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={booking._id} 
              className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6 flex-1">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Car size={32} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{booking.vehicleId?.name || 'Unknown Vehicle'}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(booking.startDate).toLocaleDateString()}</span>
                    <span>→</span>
                    <span className="flex items-center gap-1">{new Date(booking.endDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-12 flex-1 justify-center">
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Total Paid</p>
                  <p className="text-xl font-bold text-white">${booking.totalPrice}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Status</p>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    booking.status === 'confirmed' ? 'bg-green-500/20 text-green-500' : 
                    booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                    'bg-red-500/20 text-red-500'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>

              {user.role === 'admin' && booking.status === 'pending' && (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => updateStatus(booking._id, 'confirmed')}
                    className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20 transition-colors"
                  >
                    <CheckCircle size={20} />
                  </button>
                  <button 
                    onClick={() => updateStatus(booking._id, 'cancelled')}
                    className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          ))
        )}
        {!loading && bookings.length === 0 && (
          <div className="glass-card p-20 text-center text-gray-500 italic">
            No bookings found.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
