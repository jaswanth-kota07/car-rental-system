import { Search, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="relative min-h-screen">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070"
          alt="Luxury Car"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Real-time availability • Instant confirmation
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
            Drive Something <br />
            <span className="gradient-text">Unforgettable.</span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Premium performance and luxury rentals. Book in seconds, drive in style — no calls, no paperwork, no surprises.
          </p>



          <div className="mt-12 flex flex-wrap gap-12">
            <div>
              <h3 className="text-3xl font-bold">120+</h3>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Vehicles</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">24/7</h3>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Support</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">4.9★</h3>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
