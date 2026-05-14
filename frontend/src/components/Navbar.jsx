import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter uppercase">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Zap size={20} fill="white" />
          </div>
          <span className="tracking-[0.2em]">Ignition</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-300">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/fleet" className="hover:text-primary transition-colors">Fleet</Link>
          {user && user.role === 'admin' ? (
            <>
              <Link to="/admin/dashboard" className="hover:text-primary transition-colors">Admin Panel</Link>
              <Link to="/dashboard" className="hover:text-primary transition-colors">Manage Bookings</Link>
            </>
          ) : user && (
            <Link to="/dashboard" className="hover:text-primary transition-colors">My Bookings</Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-400">Hi, {user.name.split(' ')[0]}</span>
              <button 
                onClick={logout}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold hover:text-primary transition-colors">Sign In</Link>
              <Link to="/signup" className="btn-primary text-sm">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
