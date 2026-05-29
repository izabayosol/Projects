import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../api/authAPI';

const Navbar = ({ setIsAuthenticated }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setIsAuthenticated(false);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-teal-900 text-white shadow-lg print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link to="/dashboard" className="text-2xl font-bold">
            SMS
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/dashboard" className="hover:text-teal-200 transition">
              Dashboard
            </Link>
            <Link to="/products" className="hover:text-teal-200 transition">
              Products
            </Link>
            <Link to="/warehouses" className="hover:text-teal-200 transition">
              Warehouses
            </Link>
            <Link to="/transactions" className="hover:text-teal-200 transition">
              Transactions
            </Link>
            <Link to="/reports" className="hover:text-teal-200 transition">
              Reports
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm transition"
            >
              Logout
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-2xl"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/dashboard"
              className="block px-4 py-2 hover:bg-teal-800 rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/products"
              className="block px-4 py-2 hover:bg-teal-800 rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/warehouses"
              className="block px-4 py-2 hover:bg-teal-800 rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Warehouses
            </Link>
            <Link
              to="/transactions"
              className="block px-4 py-2 hover:bg-teal-800 rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Transactions
            </Link>
            <Link
              to="/reports"
              className="block px-4 py-2 hover:bg-teal-800 rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Reports
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
