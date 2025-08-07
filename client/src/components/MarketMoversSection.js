import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const StockCard = ({ stock, positive }) => (
    <Link to={`/stock/${stock.ticker}`} className="bg-brand-gray p-4 rounded-lg border border-brand-border hover:border-brand-blue transition-colors cursor-pointer group block">
        <h3 className="font-semibold text-white truncate">{stock.CompanyName || stock.name}</h3>
        <p className="text-lg font-bold my-1 text-white">₹{parseFloat(stock.price).toFixed(2)}</p>
        <p className={`text-sm ${positive ? 'text-brand-green' : 'text-red-500'}`}>{stock.change}</p>
    </Link>
);

const MarketMoversSection = () => {
    const [activeTab, setActiveTab] = useState('Gainers');
    const [movers, setMovers] = useState({ topGainers: [], topLosers: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovers = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:5000/api/stocks/top-movers');
                const data = await response.json();
                setMovers(data);
            } catch (error) {
                console.error("Failed to fetch market movers:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovers();
    }, []);

    const tabs = ['Gainers', 'Losers'];
    const dataMap = {
        'Gainers': movers.topGainers,
        'Losers': movers.topLosers,
    };
    
    if (loading) {
        return <div className="text-center text-brand-text-light">Loading Top Movers...</div>
    }

    return (
        <section>
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-2 border border-brand-border p-1 rounded-lg">
                    {tabs.map(tab => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeTab === tab ? 'bg-brand-light-gray text-white' : 'text-brand-text-light hover:bg-brand-light-gray/50'}`}
                        >
                            Top {tab}
                        </button>
                    ))}
                </div>
                <Link to="/market-movers" className="text-brand-blue font-semibold text-sm hover:underline">See more</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {dataMap[activeTab].map(stock => (
                    <StockCard key={stock.ticker} stock={stock} positive={activeTab === 'Gainers'} />
                ))}
            </div>
        </section>
    );
};

export default MarketMoversSection;