// src/pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center themed-bg-page themed-text-primary p-6">
      <h1 className="text-5xl font-extrabold mb-4 animate-fade-in-down">
        NEXLEX AI BUSINESS <br /> AI NEXT GEN
      </h1>
      <p className="text-xl md:text-2xl mb-8 max-w-2xl animate-fade-in-up delay-200">
        EMPOWERING YOUR BUSINESS WITH CUTTING-EDGE AI SOLUTIONS FOR GROWTH AND EFFICIENCY.
      </p>
      <div className="flex space-x-4 animate-fade-in-up delay-400">
        <Link
          to="/signup"
          className="px-8 py-3 rounded-full text-lg font-semibold themed-bg-primary text-white hover:themed-bg-primary-dark transition duration-300 shadow-lg"
        >
          Get Started
        </Link>
        <Link
          to="/about-us"
          className="px-8 py-3 rounded-full text-lg font-semibold border-2 themed-border themed-text-primary hover:themed-bg-surface-accent transition duration-300"
        >
          Learn More
        </Link>
      </div>
      <p className="mt-12 text-sm themed-text-secondary animate-fade-in-up delay-600">
        "YOUR PARTNER IN BUSINESS GROWTH."
      </p>

      {/* --- TEMPORARY TEST LINK REMOVED --- */}
      {/* The div below has been removed:
      <div className="mt-8">
        <Link
          to="/pricing"
          className="px-6 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700 transition duration-300"
        >
          Test Pricing Page Link (TEMP)
        </Link>
      </div>
      */}

    </div>
  );
}

export default HomePage;






