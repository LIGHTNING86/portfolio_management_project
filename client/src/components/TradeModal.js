import React from 'react';
import { X } from 'lucide-react';

const TradeModal = ({ isOpen, onClose, tradeType, stock }) => {
  if (!isOpen) return null;
  const isBuy = tradeType === 'Buy';
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-brand-gray rounded-lg p-8 w-full max-w-md border border-brand-border relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-brand-text-light hover:text-white"><X size={24} /></button>
        <h2 className={`text-2xl font-bold mb-2 ${isBuy ? 'text-brand-green' : 'text-red-500'}`}>{tradeType} {stock.name}</h2>
        <p className="text-sm text-brand-text-light mb-6">({stock.ticker})</p>
        <form>
            <div className="mb-4">
                <label htmlFor="quantity" className="block text-sm font-medium text-brand-text-light mb-1">Quantity</label>
                <input type="number" id="quantity" placeholder="0" className="w-full bg-brand-light-gray border border-brand-border rounded-lg p-2 text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"/>
            </div>
            <div className="mb-6">
                <label htmlFor="price" className="block text-sm font-medium text-brand-text-light mb-1">Price</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-light">$</span>
                    <input type="text" id="price" value="15215.70" readOnly className="w-full bg-brand-dark border border-brand-border rounded-lg p-2 pl-6 text-brand-text-light"/>
                </div>
            </div>
            <div className="flex justify-between items-center text-white mb-6">
                <span className="font-medium">Estimated Cost:</span>
                <span className="font-bold text-lg">$0.00</span>
            </div>
            <button type="submit" className={`w-full font-semibold py-3 rounded-lg transition-colors text-white ${isBuy ? 'bg-brand-green hover:bg-green-500' : 'bg-red-500 hover:bg-red-600'}`}>{tradeType}</button>
        </form>
      </div>
    </div>
  );
};
export default TradeModal;