import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const navLinks = [
  { name: 'NGOs', path: '/ngos' },
  { name: 'Emergency', path: '/emergency' },
  { name: 'Donate Items', path: '/donate-items' },
  { name: 'Volunteer', path: '/volunteer' },
  { name: 'Nearby Me', path: '/nearby' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, userProfile, logout } = useAuth();
  const location = useLocation();
  const isActive = (p) => location.pathname === p;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30 group-hover:bg-blue-500 transition-colors">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              CareBridge
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.path} to={l.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(l.path)
                    ? 'text-blue-400 bg-blue-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/8'
                }`}>
                {l.name}
              </Link>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                  <User className="w-4 h-4" />
                  <span>{userProfile?.name?.split(' ')[0] || 'Dashboard'}</span>
                </Link>
                <button onClick={logout}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login"
                  className="px-4 py-2 text-sm font-medium text-white border border-white/20 rounded-xl hover:bg-white/10 transition-all">
                  Sign in
                </Link>
                <Link to="/login?mode=register"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/25">
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 transition-colors">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(l => (
              <Link key={l.path} to={l.path} onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                {l.name}
              </Link>
            ))}
            <div className="flex gap-2 pt-4 border-t border-white/10">
              <Link to="/login" onClick={() => setIsOpen(false)}
                className="flex-1 py-2.5 text-center text-sm font-medium border border-white/20 rounded-xl text-white hover:bg-white/10">
                Sign in
              </Link>
              <Link to="/login?mode=register" onClick={() => setIsOpen(false)}
                className="flex-1 py-2.5 text-center text-sm font-medium bg-blue-600 rounded-xl text-white hover:bg-blue-500">
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
