import React, { useState } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Plus, Search, ChevronDown } from 'lucide-react';
import TradePanel from '../components/TradePanel';

// Mock Data
const watchlists = {
  'My Watchlist': [
    { name: 'State Bank of India', ticker: 'SBIN', price: 808.80, change: '+8.20 (+1.02%)', positive: true },
    { name: 'Reliance Industries', ticker: 'RELIANCE', price: 2950.45, change: '-15.75 (-0.53%)', positive: false },
  ],
  'Tech Sector': [
    { name: 'Tata Consultancy', ticker: 'TCS', price: 3850.10, change: '+45.20 (+1.18%)', positive: true },
    { name: 'Infosys Ltd', ticker: 'INFY', price: 1650.75, change: '+12.30 (+0.75%)', positive: true },
    { name: 'Wipro Ltd', ticker: 'WIPRO', price: 550.90, change: '-2.10 (-0.38%)', positive: false },
  ],
  'Banking Sector': [
    { name: 'HDFC Bank', ticker: 'HDFCBANK', price: 1550.60, change: '+5.40 (+0.35%)', positive: true },
    { name: 'ICICI Bank', ticker: 'ICICIBANK', price: 1105.20, change: '-8.10 (-0.73%)', positive: false },
    { name: 'State Bank of India', ticker: 'SBIN', price: 808.80, change: '+8.20 (+1.02%)', positive: true },
  ]
};

const chartData = [{v:1},{v:3},{v:2},{v:5},{v:4}];

const WatchlistPage = () => {
  const [activeWatchlist, setActiveWatchlist] = useState('My Watchlist');
  const [selectedStock, setSelectedStock] = useState(watchlists[activeWatchlist][0]);

  const currentStocks = watchlists[activeWatchlist];

  return (
    <div>
      <div className="flex items-center border-b border-brand-border mb-6">
        {Object.keys(watchlists).map(name => (
          <button 
            key={name}
            onClick={() => {
              setActiveWatchlist(name);
              setSelectedStock(watchlists[name][0]);
            }}
            className={`py-2 px-4 font-semibold transition-colors ${activeWatchlist === name ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-text-light hover:text-white'}`}
          >
            {name}
          </button>
        ))}
        <button className="ml-4 p-2 rounded-full hover:bg-brand-light-gray">
          <Plus size={20} className="text-brand-blue" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Stock List */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center bg-brand-light-gray rounded-lg px-3 py-2 w-full max-w-xs">
              <Search size={20} className="text-brand-text-light" />
              <input type="text" placeholder="Search & add" className="bg-transparent ml-2 w-full text-brand-text focus:outline-none" />
            </div>
            <button className="flex items-center text-brand-text-light hover:text-white">
              Company <ChevronDown size={16} className="ml-1" />
            </button>
          </div>

          <div className="bg-brand-gray rounded-lg border border-brand-border overflow-hidden">
            <table className="w-full text-left">
              <tbody>
                {currentStocks.map((stock) => (
                  <tr 
                    key={stock.ticker} 
                    className={`border-b border-brand-border last:border-b-0 cursor-pointer transition-colors ${selectedStock.ticker === stock.ticker ? 'bg-brand-blue/10' : 'hover:bg-brand-light-gray'}`}
                    onClick={() => setSelectedStock(stock)}
                  >
                    <td className="p-4 font-semibold text-white">{stock.name}</td>
                    <td className="p-4 w-24">
                      <div style={{height: '30px'}}>
                        <ResponsiveContainer>
                          <AreaChart data={chartData}>
                            <defs>
                              <linearGradient id={stock.positive ? "posGradW" : "negGradW"} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={stock.positive ? '#3FB950' : '#F85149'} stopOpacity={0.4}/>
                                <stop offset="95%" stopColor={stock.positive ? '#3FB950' : '#F85149'} stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="v" stroke={stock.positive ? '#3FB950' : '#F85149'} strokeWidth={2} fill={`url(#${stock.positive ? "posGradW" : "negGradW"})`} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <p className="font-semibold text-white">₹{stock.price.toFixed(2)}</p>
                    </td>
                    <td className="p-4 text-right">
                      <p className={`text-sm font-semibold ${stock.positive ? 'text-brand-green' : 'text-red-500'}`}>{stock.change}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Trade Panel */}
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
          <TradePanel stock={selectedStock} />
        </div>
      </div>
    </div>
  );
};

export default WatchlistPage;
