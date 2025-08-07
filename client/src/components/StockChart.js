import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const StockChart = ({ ticker, stockData }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [interval, setInterval] = useState('minute'); // Default to 1D view

  useEffect(() => {
    const fetchChartData = async () => {
      if (!ticker) return;
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/stocks/history/${ticker}?interval=${interval}`);
        const data = await response.json();
        
        // The backend now provides a consistent 'Date' property for all intervals.
        // This frontend code correctly formats it based on the selected interval.
        if (Array.isArray(data)) {
            const formattedData = data.map(item => ({
              date: interval === 'minute'
                ? new Date(item.Date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
                : new Date(item.Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              price: parseFloat(item.Close),
            }));
            setChartData(formattedData);
        } else {
            setChartData([]);
            console.error("Received non-array data from API:", data);
        }
      } catch (error) {
        console.error("Failed to fetch chart data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [ticker, interval]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 text-white p-3 rounded-lg border border-brand-border">
          <p className="label text-sm">{payload[0].payload.date}</p>
          <p className="intro font-bold text-lg">{`₹${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
    return null;
  };

  const intervalButtons = [
      { label: '1D', value: 'minute' },
      { label: 'Daily', value: 'daily' },
      { label: 'Weekly', value: 'weekly' },
      { label: 'Monthly', value: 'monthly' }
  ];

  return (
    <div className="bg-brand-gray p-6 rounded-lg">
      <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-brand-blue rounded-md flex items-center justify-center text-white font-bold">{ticker.charAt(0)}</div>
          <h3 className="text-2xl font-semibold ml-4">{stockData.name}</h3>
        </div>
        <div className="flex items-center space-x-1 bg-brand-light-gray p-1 rounded-lg">
          {intervalButtons.map(btn => (
            <button 
              key={btn.value} 
              onClick={() => setInterval(btn.value)}
              className={`px-3 py-1 text-sm rounded-md capitalize ${interval === btn.value ? 'bg-brand-dark' : 'text-brand-text-light hover:bg-brand-dark'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-baseline mb-2">
        <p className="text-4xl font-bold">{stockData.price}</p>
        <p className={`ml-4 ${stockData.positive ? 'text-brand-green' : 'text-red-500'}`}>{stockData.change}</p>
      </div>
      
      <div style={{ width: '100%', height: 300 }}>
        {loading ? (
          <div className="flex items-center justify-center h-full text-brand-text-light">Loading Chart...</div>
        ) : (
          <ResponsiveContainer>
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={stockData.positive ? '#3FB950' : '#F85149'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={stockData.positive ? '#3FB950' : '#F85149'} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#8B949E" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="#8B949E" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                domain={['dataMin - 10', 'dataMax + 10']} 
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#C9D1D9', strokeWidth: 1, strokeDasharray: '3 3' }} />
              <Area type="monotone" dataKey="price" stroke={stockData.positive ? '#3FB950' : '#F85149'} strokeWidth={2} fillOpacity={1} fill="url(#chartGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default StockChart;