// FILE: src/components/StockDetails.js
// This file is updated to fix the duplicate key error.

import React from 'react';
import { BarChart, MoreHorizontal } from 'lucide-react';

const StockDetails = () => {
    // FIX: Changed the duplicate 'Previous Close' label to a unique one.
    const details = [
        { label: 'Previous Close', value: '4,566.48'},
        { label: 'Day Range', value: '4,533.94 - 4,598.53'},
        { label: 'Year Range', value: '3,233.94 - 4,598.53'},
        { label: 'Market Cap', value: '$40.3 T USD'},
        { label: 'Volume', value: '2,924,798'},
        { label: 'Dividend Yield', value: '1.42%'},
        { label: 'P/E Ratio', value: '31.08'},
        { label: 'Asset Type', value: 'INDEX'}, // Changed from 'Previous Close'
    ];

    return (
    <div className="bg-brand-gray p-6 rounded-lg w-full lg:w-80 flex-shrink-0">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Details</h3>
        <button className="text-brand-text-light"><MoreHorizontal /></button>
      </div>
      <div className="flex justify-between items-center mb-6">
        <p className="font-semibold">S&P 500</p>
        <div className="w-8 h-8 bg-brand-blue rounded-md flex items-center justify-center text-white font-bold">S&P</div>
      </div>
      {details.map(item => (
        <div key={item.label} className="flex justify-between items-center py-3 border-b border-brand-border last:border-b-0">
            <p className="text-brand-text-light text-sm">{item.label}</p>
            <p className="font-semibold text-sm">{item.value}</p>
        </div>
      ))}
      <div className="mt-6 flex items-center justify-between bg-brand-light-gray p-4 rounded-lg">
        <div>
            <p className="text-sm text-brand-text-light">Market Cap</p>
            <p className="text-xl font-bold">$40.3 T</p>
        </div>
        <BarChart size={32} className="text-brand-blue" />
      </div>
    </div>
)};

export default StockDetails;
