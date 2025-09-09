// src/main.jsx (or src/index.jsx) - Example of what you might have
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <--- This import is fine
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* <--- THIS IS THE OUTER ROUTER THAT'S CAUSING THE CONFLICT */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
