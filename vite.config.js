// vite.config.js - Copy and paste this ENTIRE block into your file

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // <--- ADD THIS LINE

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { // <--- YOUR EXISTING SERVER CONFIGURATION
    port: 5173
  },
  resolve: { // <--- ADD THIS NEW BLOCK
    alias: {
      // This alias creates a shortcut "@firebaseConfig" that points directly
      // to your firebaseConfig.js file using its absolute path.
      '@firebaseConfig': path.resolve(__dirname, './src/firebase/firebaseConfig.js'),
    },
  },
});

