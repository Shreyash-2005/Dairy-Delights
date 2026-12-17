import React from 'react';
import ReactDOM from 'react-dom/client'; // Make sure to use the right method for React 18+
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals'; // Import reportWebVitals

const root = ReactDOM.createRoot(document.getElementById('root')); // Use createRoot for React 18+
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals(); // Call reportWebVitals to measure performance
