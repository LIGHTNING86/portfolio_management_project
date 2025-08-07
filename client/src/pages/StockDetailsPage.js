import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import StockChart from '../components/StockChart';
import StockDetails from '../components/StockDetails';
import TradeModal from '../components/TradeModal';

const StockDetailsPage = () => {
  const { ticker } = useParams();
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tradeType, setTradeType] = useState('Buy');

  useEffect(() => {
    const fetchStockDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/stocks/details/${ticker}`);
        if (!response.ok) {
          throw new Error('Stock not found');
        }
        const data = await response.json();
        setStockData(data);
      } catch (error) {
        console.error("Failed to fetch stock details:", error);
        setStockData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchStockDetails();
  }, [ticker]);

  const openModal = (type) => {
    setTradeType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (loading) {
    return <div className="text-center text-white text-xl">Loading Stock Details...</div>;
  }

  if (!stockData) {
    return <div className="text-center text-red-500 text-xl">Could not load data for {ticker}. Please check the ticker symbol.</div>;
  }

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold text-white">{stockData.name} ({ticker})</h1>
          <div className="flex items-baseline mt-1">
            <p className="text-2xl font-semibold text-white">{stockData.price}</p>
            <p className={`ml-3 text-lg font-semibold ${stockData.positive ? 'text-brand-green' : 'text-red-500'}`}>{stockData.change}</p>
          </div>
        </div>
        <div className="flex space-x-4">
          <button onClick={() => openModal('Buy')} className="bg-brand-green text-white font-semibold px-8 py-2 rounded-lg hover:bg-green-500 transition-colors">Buy</button>
          <button onClick={() => openModal('Sell')} className="bg-red-500 text-white font-semibold px-8 py-2 rounded-lg hover:bg-red-600 transition-colors">Sell</button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 mt-8">
        <div className="flex-grow">
          <StockChart ticker={ticker} stockData={stockData} />
        </div>
        <StockDetails />
      </div>
      <TradeModal isOpen={isModalOpen} onClose={closeModal} tradeType={tradeType} stock={{ ticker, name: stockData.name }} />
    </>
  );
};

export default StockDetailsPage;