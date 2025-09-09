// src/components/Footer.jsx
import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    // themed-footer-bg and themed-footer-text for theme-aware styling
    <div className="themed-footer-bg themed-footer-text p-4 mt-8">
      <p className="text-center text-sm">
        &copy; {currentYear} NEXLEX AI BUSINESS - AI NEXT GEN. All rights reserved.
      </p>
    </div>
  );
}

export default Footer;
