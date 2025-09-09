// src/components/PublicNavbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function PublicNavbar() {
  return (
    <nav className="p-4 shadow-md themed-navbar-bg themed-navbar-text flex justify-between items-center fixed top-0 left-0 w-full z-40">
      <Link to="/" className="text-xl font-bold no-underline themed-navbar-text">
        NEXLEX AI BUSINESS
      </Link>
      <div>
        <Link to="/" className="mx-2 hover:underline no-underline themed-navbar-text">Home</Link>
        <Link to="/about-us" className="mx-2 hover:underline no-underline themed-navbar-text">About Us</Link>
        <Link to="/pricing" className="mx-2 hover:underline no-underline themed-navbar-text">Pricing</Link>
        <Link
          to="/login"
          className="ml-4 px-4 py-2 rounded-md border-2 themed-border-primary themed-text-primary hover:themed-bg-primary-dark hover:text-white transition-colors duration-200"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default PublicNavbar;
