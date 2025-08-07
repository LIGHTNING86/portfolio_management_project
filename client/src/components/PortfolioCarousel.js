import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { ChevronRight } from 'lucide-react';

const chartData = [
  { value: 4300 }, { value: 4200 }, { value: 4500 }, { value: 4487.90 }, { value: 4600 },
];

const PortfolioCarousel = () => {
  const [portfolioData, setPortfolioData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/portfolio/1/holdings');
        const data = await response.json();

        // FIX: Calculate derived properties on the frontend to prevent crashes
        const formattedData = data.map(stock => {
            const ltp = parseFloat(stock.ltp) || 0;
            const prevClose = parseFloat(stock.PrevClose) || ltp;
            const quantity = parseInt(stock.quantity, 10);
            const changeValue = ltp - prevClose;
            const changePercent = prevClose !== 0 ? (changeValue / prevClose) * 100 : 0;

            return {
                ...stock,
                value: (quantity * ltp).toLocaleString('en-IN', { maximumFractionDigits: 2 }),
                change: `${changeValue >= 0 ? '+' : ''}${changeValue.toFixed(2)} (${changePercent.toFixed(2)}%)`,
                chartColor: changeValue >= 0 ? '#3FB950' : '#F85149'
            };
        });
        setPortfolioData(formattedData);
      } catch (error) {
        console.error("Failed to fetch portfolio data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) {
    return <div className="h-48 text-center text-brand-text-light">Loading Your Portfolio...</div>;
  }

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Your Stock Portfolio</h2>
      <div className="relative">
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {portfolioData.map((stock, index) => (
            <Link to={`/stock/${stock.ticker}`} key={index} className="bg-brand-gray p-4 rounded-lg flex-shrink-0 w-60 hover:bg-brand-light-gray transition-colors">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center font-bold text-sm">{stock.ticker.charAt(0)}</div>
                <div className="ml-2">
                  <p className="font-semibold text-sm truncate">{stock.name}</p>
                  <p className="text-xs text-brand-text-light">{stock.ticker}</p>
                </div>
                {/* FIX: Added a check to ensure stock.change exists before calling .startsWith */}
                <p className={`ml-auto text-sm font-semibold ${stock.change && stock.change.startsWith('+') ? 'text-brand-green' : 'text-red-500'}`}>{stock.change || 'N/A'}</p>
              </div>
              <p className="text-lg font-bold">Current Value</p>
              <p className="text-2xl font-bold mb-2">₹{stock.value}</p>
              <div style={{ height: '40px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`colorValue${index}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={stock.chartColor} stopOpacity={0.4}/>
                        <stop offset="95%" stopColor={stock.chartColor} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke={stock.chartColor} strokeWidth={2} fillOpacity={1} fill={`url(#colorValue${index})`} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Link>
          ))}
        </div>
        <button className="absolute right-0 top-1/2 -translate-y-1/2 transform bg-white/10 backdrop-blur-sm rounded-full p-2 -mr-4 hidden lg:block">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default PortfolioCarousel;
