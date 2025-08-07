import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AppProvider } from './context/AppContext';
import { MarketDataProvider } from './context/MarketDataContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <MarketDataProvider> 
      <AppProvider>
        <App />
      </AppProvider>
    </MarketDataProvider> 
  </React.StrictMode>
);