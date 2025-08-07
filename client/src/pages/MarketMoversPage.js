// FILE: src/pages/MarketMoversPage.js
// This page is now fully dynamic, fetching data from the backend.

import React, { useState, useEffect } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import TradePanel from '../components/TradePanel';

const chartData = [{v:1},{v:3},{v:2},{v:5},{v:4}]; // Dummy data for sparklines

const MarketMoversPage = () => {
  const [marketMovers, setMarketMovers] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMarketMovers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/stocks/market-movers');
        const data = await response.json();
        setMarketMovers(data);
        if (data.length > 0) {
          setSelectedStock(data[0]); // Set the first stock as selected by default
        }
      } catch (error) {
        console.error("Failed to fetch market movers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMarketMovers();
  }, []);

  if (loading) {
    return <div className="text-center text-white text-xl">Loading Market Data...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Most Traded Stocks</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Stock List */}
        <div className="flex-grow">
          <div className="bg-brand-gray rounded-lg border border-brand-border overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-brand-light-gray">
                <tr>
                  <th className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider">Company</th>
                  <th className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider"></th>
                  <th className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider text-right">Market Price</th>
                  <th className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider text-right">1 Day Low</th>
                  <th className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider text-right">1 Day High</th>
                </tr>
              </thead>
              <tbody>
                {marketMovers.map((stock) => (
                  <tr 
                    key={stock.ticker} 
                    className={`border-b border-brand-border last:border-b-0 cursor-pointer transition-colors ${selectedStock?.ticker === stock.ticker ? 'bg-brand-blue/10' : 'hover:bg-brand-light-gray'}`}
                    onClick={() => setSelectedStock(stock)}
                  >
                    <td className="p-4 font-semibold text-white">{stock.name}</td>
                    <td className="p-4 w-24">
                      <div style={{height: '30px'}}>
                        <ResponsiveContainer>
                          <AreaChart data={chartData}>
                            <defs>
                              <linearGradient id={stock.positive ? "posGrad" : "negGrad"} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={stock.positive ? '#3FB950' : '#F85149'} stopOpacity={0.4}/>
                                <stop offset="95%" stopColor={stock.positive ? '#3FB950' : '#F85149'} stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="v" stroke={stock.positive ? '#3FB950' : '#F85149'} strokeWidth={2} fill={`url(#${stock.positive ? "posGrad" : "negGrad"})`} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <p className="font-semibold text-white">₹{stock.price.toFixed(2)}</p>
                      <p className={`text-sm ${stock.positive ? 'text-brand-green' : 'text-red-500'}`}>{stock.change}</p>
                    </td>
                    <td className="p-4 text-white text-right">₹{stock.dayLow.toFixed(2)}</td>
                    <td className="p-4 text-white text-right">₹{stock.dayHigh.toFixed(2)}</td>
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

export default MarketMoversPage;
