import React, { createContext, useState, useContext, useEffect } from 'react';

const MarketDataContext = createContext();

// This is a custom hook that other components can use to access the data
export const useMarketData = () => {
  return useContext(MarketDataContext);
};

export const MarketDataProvider = ({ children }) => {
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMarketData = async () => {
    try {
      // Fetch the latest market data from your backend
      const response = await fetch('http://localhost:5000/api/stocks/market-data');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setMarketData(data);
    } catch (error) {
      console.error("Failed to fetch market data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch data immediately on component mount
    fetchMarketData();

    // Then, set up an interval to fetch data every 5 seconds to simulate real-time updates
    const intervalId = setInterval(fetchMarketData, 5000);

    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

  const value = {
    marketData,
    loading,
  };

  return (
    <MarketDataContext.Provider value={value}>
      {children}
    </MarketDataContext.Provider>
  );
};