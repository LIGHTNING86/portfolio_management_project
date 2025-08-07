import React from 'react';

const marketData = [
  { name: 'NIFTY 50', value: '24,649.55', change: '-73.20 (0.30%)', positive: false },
  { name: 'SENSEX', value: '80,710.25', change: '-308.47 (0.38%)', positive: false },
  { name: 'BANKNIFTY', value: '55,360.25', change: '-259.10 (0.47%)', positive: false },
  { name: 'FINNIFTY', value: '26,372.10', change: '+12.50 (0.05%)', positive: true },
];

const MarketTicker = () => {
  return (
    <div className="bg-brand-gray border-b border-brand-border px-6 py-2">
      <div className="flex space-x-8 overflow-x-auto scrollbar-hide">
        {marketData.map((item) => (
          <div key={item.name} className="flex items-baseline flex-shrink-0">
            <p className="font-semibold text-sm text-brand-text-light">{item.name}</p>
            <p className={`ml-2 text-sm font-medium ${item.positive ? 'text-brand-green' : 'text-red-500'}`}>{item.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;