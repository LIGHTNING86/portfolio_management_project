import React from 'react';

const marketData = [
  { name: 'NIFTY 50', value: '24,649.55', change: '-73.20 (0.30%)', positive: false },
  { name: 'SENSEX', value: '80,710.25', change: '-308.47 (0.38%)', positive: false },
  { name: 'BANKNIFTY', value: '55,360.25', change: '-259.10 (0.47%)', positive: false },
  { name: 'MIDCPNIFTY', value: '12,761.05', change: '-100.05 (0.78%)', positive: false },
  { name: 'FINNIFTY', value: '26,372.10', change: '+12.50 (0.05%)', positive: true },
  { name: 'NIFTY 100', value: '25,432.80', change: '-88.15 (0.35%)', positive: false },
  { name: 'NIFTY 200', value: '15,123.45', change: '+50.25 (0.33%)', positive: true },
];

const MarketCarousel = () => {
  return (
    <div className="bg-brand-dark py-3 overflow-hidden">
      <div className="flex animate-marquee-infinite whitespace-nowrap">
        {marketData.map((item, index) => (
          <div key={index} className="flex items-baseline mx-6">
            <p className="font-semibold text-sm text-brand-text-light">{item.name}</p>
            <p className="ml-3 font-medium text-white">{item.value}</p>
            <p className={`ml-2 text-sm font-medium ${item.positive ? 'text-brand-green' : 'text-red-500'}`}>{item.change}</p>
          </div>
        ))}
         {marketData.map((item, index) => ( // Duplicate for seamless loop
          <div key={`dup-${index}`} className="flex items-baseline mx-6">
            <p className="font-semibold text-sm text-brand-text-light">{item.name}</p>
            <p className="ml-3 font-medium text-white">{item.value}</p>
            <p className={`ml-2 text-sm font-medium ${item.positive ? 'text-brand-green' : 'text-red-500'}`}>{item.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketCarousel;