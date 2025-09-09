// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Assuming your global CSS is here
import { BrowserRouter } from 'react-router-dom';

// IMPORTANT: This line ensures your Firebase configuration is loaded and services are initialized.
import './firebase/firebase-init.js';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
