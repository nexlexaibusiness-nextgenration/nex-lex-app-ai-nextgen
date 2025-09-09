// src/components/ThemeToggle.jsx
import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react'; // Assuming you have Lucide icons installed

function ThemeToggle() {
  // Initialize theme state based on current document class or default to 'light'
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.document) {
      return document.documentElement.classList.contains('dark-mode') ? 'dark' : 'light';
    }
    return 'light'; // Default for server-side rendering or initial load
  });

  // Effect to apply or remove dark-mode class on the <html> element
  useEffect(() => {
    if (typeof window !== 'undefined' && window.document) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark-mode');
      } else {
        document.documentElement.classList.remove('dark-mode');
      }
    }
  }, [theme]); // Re-run effect when theme changes

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full themed-bg-surface themed-text-primary shadow-md hover:shadow-lg transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mb-2"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}

export default ThemeToggle;
