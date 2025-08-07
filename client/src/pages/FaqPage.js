import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqData = [
  { q: 'How do I place a stock order?', a: 'You can place an order by navigating to the stock\'s detail page and using the Buy/Sell panel. Select your order type (Delivery or Intraday), enter the quantity, and confirm your transaction.' },
  { q: 'What are the market trading hours?', a: 'The Indian stock market is open from 9:15 AM to 3:30 PM IST, Monday through Friday, excluding public holidays.' },
  { q: 'How do I add funds to my account?', a: 'Adding funds is not yet implemented in this version of the application. This feature will be available in a future update.' },
  { q: 'Where can I find my P&L statement?', a: 'You can view your overall Profit & Loss on the Holdings page. Detailed statements will be available for download in the "Reports" section soon.' },
];

const FaqItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-brand-border">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left p-6 hover:bg-brand-light-gray/50">
        <span className="text-lg font-semibold text-white">{item.q}</span>
        <ChevronDown size={24} className={`text-brand-text-light transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-6 pt-0">
          <p className="text-brand-text-light">{item.a}</p>
        </div>
      )}
    </div>
  );
};

const FaqPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h1>
      <div className="bg-brand-gray rounded-lg border border-brand-border overflow-hidden">
        {faqData.map((item, index) => (
          <FaqItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default FaqPage;