import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, PlusCircle, ChevronDown, Megaphone, FileText, Calendar, Sliders, Filter, ArrowUpRight } from 'lucide-react';
import MarketMoversSection from '../components/MarketMoversSection';
import PortfolioCarousel from '../components/PortfolioCarousel'; // Import PortfolioCarousel

// Mock Data for sections not yet connected
const watchlists = [
  { name: 'My Core Stocks', items: 5 },
  { name: 'Tech Watch', items: 8 },
];
const tools = [
    { icon: Megaphone, name: 'IPO' }, { icon: FileText, name: 'MTF' },
    { icon: Sliders, name: 'Bonds' }, { icon: TrendingUp, name: 'Intraday' },
    { icon: Calendar, name: 'Events' }, { icon: Filter, name: 'Screener' },
];

const DashboardPage = () => {
  const [mostTraded, setMostTraded] = useState([]);
  const [loadingMostTraded, setLoadingMostTraded] = useState(true);

  useEffect(() => {
    const fetchMostTraded = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/stocks/most-traded');
        const data = await response.json();
        setMostTraded(data);
      } catch (error) {
        console.error("Failed to fetch most traded stocks:", error);
      } finally {
        setLoadingMostTraded(false);
      }
    };
    fetchMostTraded();
  }, []);

  return (
    <div className="space-y-8">
      {/* This component now fetches its own data */}
      <PortfolioCarousel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Most Traded Stocks</h2>
              <Link to="/market-movers" className="text-brand-blue font-semibold text-sm hover:underline">See more</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loadingMostTraded ? (
                <p className="text-brand-text-light">Loading...</p>
              ) : (
                mostTraded.map(stock => (
                  <Link to={`/stock/${stock.ticker}`} key={stock.name} className="bg-brand-gray p-4 rounded-lg border border-brand-border hover:border-brand-blue transition-colors cursor-pointer group block">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-white">{stock.name}</h3>
                        <p className="text-lg font-bold my-1 text-white">{stock.price}</p>
                        <p className={`text-sm ${stock.positive ? 'text-brand-green' : 'text-red-500'}`}>{stock.change}</p>
                      </div>
                      <ArrowUpRight className="text-brand-text-light group-hover:text-brand-blue transition-colors flex-shrink-0" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">Products & Tools</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 text-center">
                {tools.map(tool => (
                    <div key={tool.name} className="bg-brand-gray p-4 rounded-lg border border-brand-border hover:border-brand-blue transition-colors cursor-pointer">
                        <div className="w-12 h-12 bg-brand-light-gray mx-auto rounded-full flex items-center justify-center">
                            <tool.icon className="text-brand-blue" />
                        </div>
                        <p className="mt-2 font-semibold text-sm text-brand-text">{tool.name}</p>
                    </div>
                ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">Your Investments</h3>
              <Link to="/holdings" className="text-brand-blue font-semibold text-sm hover:underline">Details</Link>
            </div>
            <div className="flex justify-between text-center px-4">
              <div>
                <p className="text-brand-text-light text-sm">Total Returns</p>
                <p className="text-2xl font-bold text-white">₹0</p>
              </div>
              <div>
                <p className="text-brand-text-light text-sm">Current Value</p>
                <p className="text-2xl font-bold text-white">₹0</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-gray p-6 rounded-lg border border-brand-border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">All Watchlists</h3>
              <Link to="/watchlist" className="text-brand-blue font-semibold text-sm hover:underline">View all</Link>
            </div>
            <div className="space-y-4">
              {watchlists.map(list => (
                <div key={list.name} className="flex justify-between items-center p-3 rounded-lg hover:bg-brand-light-gray cursor-pointer">
                  <div>
                    <p className="font-semibold text-white">{list.name}</p>
                    <p className="text-sm text-brand-text-light">{list.items} items</p>
                  </div>
                  <ChevronDown className="text-brand-text-light" />
                </div>
              ))}
            </div>
            <button className="w-full mt-6 flex items-center justify-center text-brand-blue font-semibold p-2 rounded-lg hover:bg-brand-light-gray">
              <PlusCircle size={20} className="mr-2" />
              Create new watchlist
            </button>
          </div>
        </div>
      </div>
      
      <MarketMoversSection />
    </div>
  );
};

export default DashboardPage;
