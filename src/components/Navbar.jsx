// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase/firebase-init'; // Adjust path if firebaseConfig.js is not directly in src/
import { signOut } from 'firebase/auth';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login'); // Redirect to login page after logout
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    // themed-navbar-bg class uses CSS variables for theming
    <nav className="p-4 shadow-md themed-navbar-bg themed-navbar-text flex justify-between items-center">
      <Link to="/dashboard" className="text-xl font-bold no-underline themed-navbar-text">
        NEXLEX AI BUSINESS
      </Link>
      <div>
        <Link to="/dashboard" className="mx-2 hover:underline no-underline themed-navbar-text">Dashboard</Link>
        <Link to="/crm" className="mx-2 hover:underline no-underline themed-navbar-text">CRM</Link>
        <Link to="/documents" className="mx-2 hover:underline no-underline themed-navbar-text">Documents</Link>
        <Link to="/analytics" className="mx-2 hover:underline no-underline themed-navbar-text">Analytics</Link>
        <Link to="/settings" className="mx-2 hover:underline no-underline themed-navbar-text">Settings</Link>
        <button
          onClick={handleLogout}
          className="ml-4 px-4 py-2 rounded-md border border-white text-white hover:bg-white hover:text-blue-900 transition-colors duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
