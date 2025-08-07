import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, Sector } from 'recharts';
import { Link } from 'react-router-dom';

// ... (The AllocationPieChart and renderActiveShape components remain the same) ...
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  return (
    <g>
      <text x={cx} y={cy} dy={-10} textAnchor="middle" fill="#C9D1D9" fontSize={14}>{payload.name}</text>
      <text x={cx} y={cy} dy={12} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">{`₹${value.toLocaleString('en-IN')}`}</text>
      <text x={cx} y={cy} dy={34} textAnchor="middle" fill="#8B949E" fontSize={14}>{`(${(percent * 100).toFixed(2)}%)`}</text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius} startAngle={startAngle} endAngle={endAngle} fill={fill}/>
      <Sector cx={cx} cy={cy} startAngle={startAngle} endAngle={endAngle} innerRadius={outerRadius + 6} outerRadius={outerRadius + 10} fill={fill}/>
    </g>
  );
};
const AllocationPieChart = ({ data, title }) => {
    const [activeIndex, setActiveIndex] = React.useState(0);
    const onPieEnter = (_, index) => setActiveIndex(index);
    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
    return (
        <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
            <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie activeIndex={activeIndex} activeShape={renderActiveShape} data={data} cx="50%" cy="50%" innerRadius={80} outerRadius={110} fill="#8884d8" dataKey="value" onMouseEnter={onPieEnter}>
                            {data.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={activeIndex === index ? '#fff' : 'none'} />))}
                        </Pie>
                        <Legend iconType="circle" formatter={(value, entry) => <span style={{ color: '#C9D1D9' }}>{value}</span>}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};


const HoldingsPage = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/portfolio/1/holdings');
        const data = await response.json();

        // FIX: Convert string values from the database to numbers before setting state.
        const enhancedData = data.map(h => ({
          ...h,
          avgCost: parseFloat(h.avgCost),
          ltp: parseFloat(h.ltp) || parseFloat(h.avgCost), // Use parseFloat and provide a fallback
          quantity: parseInt(h.quantity, 10),
        }));
        
        setHoldings(enhancedData);
      } catch (error) {
        console.error("Failed to fetch holdings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHoldings();
  }, []);


  if (loading) {
    return <div className="text-center text-white text-xl">Loading Portfolio Data...</div>;
  }
  
  // --- All calculations will now work correctly with numbers ---
  const totalInvestment = holdings.reduce((acc, stock) => acc + (stock.quantity * stock.avgCost), 0);
  const currentValue = holdings.reduce((acc, stock) => acc + (stock.quantity * stock.ltp), 0);
  const overallPnL = currentValue - totalInvestment;
  const overallPnLPercentage = totalInvestment > 0 ? (overallPnL / totalInvestment) * 100 : 0;

  const stockAllocationData = holdings.map(stock => ({
    name: stock.ticker,
    value: stock.quantity * stock.ltp,
  }));
  const sectorAllocationData = holdings.reduce((acc, stock) => {
    const stockValue = stock.quantity * stock.ltp;
    const existingSector = acc.find(item => item.name === stock.sector);
    if (existingSector) { existingSector.value += stockValue; } 
    else { acc.push({ name: stock.sector || 'Other', value: stockValue }); } // Add fallback for null sector
    return acc;
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Your Portfolio</h1>
      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
          <p className="text-sm text-brand-text-light">Total Investment</p>
          <p className="text-2xl font-bold text-white">₹{totalInvestment.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
        </div>
        <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
          <p className="text-sm text-brand-text-light">Current Value</p>
          <p className="text-2xl font-bold text-white">₹{currentValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
        </div>
        <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
          <p className="text-sm text-brand-text-light">Overall P&L</p>
          <p className={`text-2xl font-bold ${overallPnL >= 0 ? 'text-brand-green' : 'text-red-500'}`}>
            {overallPnL >= 0 ? '+' : ''}₹{overallPnL.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            <span className="text-lg ml-2">({overallPnLPercentage.toFixed(2)}%)</span>
          </p>
        </div>
      </div>

      {/* Allocation Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AllocationPieChart data={stockAllocationData} title="Stock Allocation" />
        <AllocationPieChart data={sectorAllocationData} title="Sector Allocation" />
      </div>

      {/* Holdings Table */}
      <div className="bg-brand-gray rounded-lg border border-brand-border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-light-gray">
            <tr>
              {['Stock', 'Qty.', 'Avg. Cost', 'LTP', 'Invested', 'Current', 'P&L'].map(header => (
                <th key={header} className="p-4 text-sm font-semibold text-brand-text-light uppercase tracking-wider">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map(stock => {
              const invested = stock.quantity * stock.avgCost;
              const currentVal = stock.quantity * stock.ltp;
              const pnl = currentVal - invested;
              const isProfit = pnl >= 0;

              return (
                <tr key={stock.ticker} className="border-b border-brand-border last:border-b-0 hover:bg-brand-light-gray">
                  <td className="p-4">
                    <Link to={`/stock/${stock.ticker}`} className="hover:text-brand-blue">
                      <p className="font-semibold text-white">{stock.ticker}</p>
                      <p className="text-sm text-brand-text-light">{stock.name}</p>
                    </Link>
                  </td>
                  <td className="p-4 text-white">{stock.quantity}</td>
                  <td className="p-4 text-white">₹{stock.avgCost.toFixed(2)}</td>
                  <td className="p-4 text-white">₹{stock.ltp.toFixed(2)}</td>
                  <td className="p-4 text-white">₹{invested.toLocaleString('en-IN')}</td>
                  <td className="p-4 text-white">₹{currentVal.toLocaleString('en-IN')}</td>
                  <td className={`p-4 font-semibold ${isProfit ? 'text-brand-green' : 'text-red-500'}`}>
                    {isProfit ? '+' : ''}₹{pnl.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HoldingsPage;