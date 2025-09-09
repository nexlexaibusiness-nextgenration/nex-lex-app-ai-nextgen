// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Firebase imports for Authentication - CORRECTED PATH HERE
import { auth } from './firebase/firebaseConfig'; // Corrected import path
import { onAuthStateChanged } from 'firebase/auth'; // From Firebase SDK itself

// Component imports
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Analytics from './pages/Analytics';
import Documents from './pages/Documents';
import Settings from './pages/Settings';
import SignupPage from './pages/SignupPage';
import AboutUsPage from './pages/AboutUsPage';
import PricingPage from './pages/PricingPage';

import Navbar from './components/Navbar';
import PublicNavbar from './components/PublicNavbar';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        console.log('User logged in:', currentUser.email, currentUser.uid);
      } else {
        console.log('User logged out.');
      }
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen themed-bg-page themed-text-primary">
        Loading application...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col themed-bg-page themed-text-primary">
      {user ? <Navbar /> : <PublicNavbar />}

      <main className="flex-grow pt-16">
        <Routes>
          {/* Public Routes - Accessible to everyone */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          {/* Protected Routes - Only accessible if user is logged in */}
          {user ? (
            <>
              <Route path="/dashboard" element={<Dashboard userId={user.uid} />} />
              <Route path="/crm" element={<CRM />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />

              {/* Redirect any other unknown authenticated routes to dashboard */}
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </>
          ) : (
            // Redirect any other unknown unauthenticated routes to Home page
            <Route path="*" element={<Navigate to="/" />} />
          )}
        </Routes>
      </main>

      {/* Footer and ThemeToggle (now always visible at the bottom) */}
      <footer className="w-full py-4 text-center themed-footer-bg themed-footer-text">
        <ThemeToggle />
        <Footer />
      </footer>
    </div>
  );
}

export default App;
