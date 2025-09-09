// src/ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context
const ThemeContext = createContext();

// 2. Create a custom hook for easy access to the theme context
export function useTheme() {
  return useContext(ThemeContext);
}

// 3. Create the ThemeProvider component
export function ThemeProvider({ children }) {
  // Initialize theme state from localStorage or default to 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme : 'light';
  });

  // Effect to apply the theme class to the document root and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement; // Represents the <html> tag

    if (theme === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }

    localStorage.setItem('theme', theme);
  }, [theme]); // Re-run this effect whenever the theme state changes

  // Function to toggle the theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Provide the theme state and toggle function to children
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
