import React, { useState } from 'react';
import { Settings } from 'lucide-react';

const TradePanel = ({ stock }) => {
  const [tradeType, setTradeType] = useState('BUY');
  const [orderType, setOrderType] = useState('Delivery');

  if (!stock) return null; // Or a placeholder

  return (
    <div className="bg-brand-gray rounded-lg border border-brand-border p-6 sticky top-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">{stock.name}</h3>
        <p className="text-sm text-brand-text-light">NSE: ₹{stock.price.toFixed(2)} <span className={stock.positive ? 'text-brand-green' : 'text-red-500'}>{stock.change}</span></p>
      </div>

      <div className="flex border-b-2 border-brand-border mb-4">
        <button 
          onClick={() => setTradeType('BUY')} 
          className={`py-2 px-4 font-semibold transition-colors w-1/2 ${tradeType === 'BUY' ? 'text-brand-green border-b-2 border-brand-green' : 'text-brand-text-light'}`}
        >
          BUY
        </button>
        <button 
          onClick={() => setTradeType('SELL')} 
          className={`py-2 px-4 font-semibold transition-colors w-1/2 ${tradeType === 'SELL' ? 'text-red-500 border-b-2 border-red-500' : 'text-brand-text-light'}`}
        >
          SELL
        </button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex space-x-2">
          {['Delivery', 'Intraday'].map(type => (
            <button 
              key={type}
              onClick={() => setOrderType(type)}
              className={`px-3 py-1 text-sm rounded-md ${orderType === type ? 'bg-brand-blue text-white' : 'bg-brand-light-gray text-brand-text-light'}`}
            >
              {type}
            </button>
          ))}
        </div>
        <p className="text-sm text-brand-text-light">MTF <span className="text-white font-semibold">2.94x</span></p>
      </div>

      <div className="flex justify-between items-center mb-4">
        <label htmlFor="qty" className="text-sm text-brand-text-light">Qty BSE</label>
        <input 
          type="number" 
          id="qty" 
          className="w-2/5 bg-brand-light-gray border border-brand-border rounded-md p-2 text-right text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
          placeholder="0"
        />
      </div>

      <div className="flex justify-between items-center mb-6">
        <label htmlFor="price" className="text-sm text-brand-text-light">Price</label>
        <button className="text-brand-blue font-semibold">At market</button>
      </div>

      <div className="flex justify-between items-center text-sm mb-6">
        <p className="text-brand-text-light">Balance: ₹0</p>
        <p className="text-brand-text-light">Approx req: ₹0</p>
      </div>

      <button className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${tradeType === 'BUY' ? 'bg-brand-green hover:bg-green-500' : 'bg-red-500 hover:bg-red-600'}`}>
        {tradeType}
      </button>
    </div>
  );
};

export default TradePanel;