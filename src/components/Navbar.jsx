import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, PenTool } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-neutral-900/90 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2 text-ink-gold">
            <PenTool size={32} />
            <span className="text-2xl font-bold tracking-widest uppercase">Ink Studio</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="hover:text-ink-gold transition-colors duration-300">Home</Link>
              <Link to="/artists" className="hover:text-ink-gold transition-colors duration-300">Artists</Link>
              <Link to="/gallery" className="hover:text-ink-gold transition-colors duration-300">Gallery</Link>
              <Link to="/book" className="bg-ink-gold text-black px-4 py-2 rounded-md font-bold hover:bg-yellow-600 transition-colors">Book Now</Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 pb-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <Link to="/" className="block px-3 py-2 hover:text-ink-gold" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/artists" className="block px-3 py-2 hover:text-ink-gold" onClick={() => setIsOpen(false)}>Artists</Link>
            <Link to="/gallery" className="block px-3 py-2 hover:text-ink-gold" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/book" className="mt-4 block px-3 py-2 text-ink-gold font-bold" onClick={() => setIsOpen(false)}>Book Appointment</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;