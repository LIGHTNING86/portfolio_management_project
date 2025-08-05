import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Home, BarChart2, Repeat, Layers, Wallet, BarChart, HelpCircle, Users, Search, Bell, ChevronDown, ChevronRight, MoreHorizontal } from 'lucide-react';

// --- MOCK DATA ---
// You will replace this with data from your API
const portfolioData = [
  { name: 'Apple, Inc', ticker: 'AAPL', value: '15,215.70', change: '+0.66%', chartColor: '#3FB950' },
  { name: 'Apple, Inc', ticker: 'AAPL', value: '15,215.70', change: '-0.42%', chartColor: '#F85149' },
  { name: 'Apple, Inc', ticker: 'AAPL', value: '15,215.70', change: '+0.66%', chartColor: '#3FB950' },
  { name: 'Apple, Inc', ticker: 'AAPL', value: '15,215.70', change: '+0.66%', chartColor: '#3FB950' },
  { name: 'Apple, Inc', ticker: 'AAPL', value: '15,215.70', change: '+0.66%', chartColor: '#3FB950' },
];

const chartData = [
  { name: 'Jul 2023', value: 4300 },
  { name: 'Aug 2023', value: 4200 },
  { name: 'Sep 2023', value: 4500 },
  { name: 'Oct 2023', value: 4487.90 },
  { name: 'Nov 2023', value: 4600 },
];

const sAndPData = [
    { name: 'S&P 500', value: '4,549.78', change: '+0.70%' },
    { name: 'S&P 500', value: '4,549.78', change: '+0.70%' },
]

// --- COMPONENTS ---

// 1. Sidebar Component
const Sidebar = () => {
  const menuItems = [
    { icon: Home, name: 'Home' },
    { icon: Repeat, name: 'Exchange' },
    { icon: BarChart, name: 'Stock & Fund', active: true },
  ];

  const subMenuItems = ['Stock/ETF', 'Index', 'Currency', 'Mutual Fund'];
  const supportItems = [{icon: Users, name: 'Community'}, {icon: HelpCircle, name: 'Help & Support'}];

  return (
    <aside className="w-64 bg-brand-gray text-brand-text p-4 flex-shrink-0 hidden md:flex flex-col">
      <div className="flex items-center mb-8">
        <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center font-bold">TP</div>
        <span className="ml-3 text-lg font-semibold">AI WATCHLIST</span>
      </div>
      
      <div className="mb-8">
        <h3 className="text-xs text-brand-text-light uppercase tracking-wider mb-2">AI Watchlist</h3>
        {sAndPData.map((item, index) => (
            <div key={index} className={`flex items-center p-2 rounded-lg mb-2 ${index === 1 ? 'bg-brand-light-gray' : ''}`}>
                <div className="w-8 h-8 bg-brand-blue rounded-md flex items-center justify-center text-white font-bold text-xs">S&P</div>
                <div className="ml-3 flex-grow">
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs text-brand-text-light">{item.value}</p>
                </div>
                <p className="text-xs text-brand-green">{item.change}</p>
            </div>
        ))}
      </div>

      <nav className="flex-grow">
        <h3 className="text-xs text-brand-text-light uppercase tracking-wider mb-2">Main Menu</h3>
        <ul>
          {menuItems.map(item => (
            <li key={item.name}>
              <a href="#" className={`flex items-center p-2 rounded-lg mb-1 ${item.active ? 'bg-brand-light-gray text-white' : 'hover:bg-brand-light-gray'}`}>
                <item.icon size={20} />
                <span className="ml-3">{item.name}</span>
                {item.active && <ChevronDown size={16} className="ml-auto" />}
              </a>
              {item.active && (
                <ul className="ml-4 mt-1">
                  {subMenuItems.map(subItem => (
                    <li key={subItem}>
                      <a href="#" className={`block p-2 text-sm rounded-lg ${subItem === 'Index' ? 'text-white' : 'text-brand-text-light hover:bg-brand-light-gray'}`}>{subItem}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
           <li className="mt-2">
              <a href="#" className="flex items-center p-2 rounded-lg mb-1 hover:bg-brand-light-gray">
                <Wallet size={20} />
                <span className="ml-3">Wallets</span>
                 <ChevronRight size={16} className="ml-auto text-brand-text-light" />
              </a>
            </li>
            <li className="mt-2">
              <a href="#" className="flex items-center p-2 rounded-lg mb-1 hover:bg-brand-light-gray">
                <BarChart2 size={20} />
                <span className="ml-3">Crypto</span>
              </a>
            </li>
        </ul>
      </nav>

      <div>
        <h3 className="text-xs text-brand-text-light uppercase tracking-wider mb-2">Support</h3>
        <ul>
            {supportItems.map(item => (
                 <li key={item.name}>
                    <a href="#" className="flex items-center p-2 rounded-lg mb-1 hover:bg-brand-light-gray">
                        <item.icon size={20} />
                        <span className="ml-3">{item.name}</span>
                    </a>
                </li>
            ))}
        </ul>
      </div>
    </aside>
  );
};

// 2. Header Component
const Header = () => (
  <header className="flex items-center justify-between p-4 bg-brand-dark border-b border-brand-border">
    <div className="flex items-center bg-brand-light-gray rounded-lg px-3 py-2 w-full max-w-xs">
      <Search size={20} className="text-brand-text-light" />
      <input type="text" placeholder="Search for stocks & more" className="bg-transparent ml-2 w-full text-brand-text focus:outline-none" />
    </div>
    <div className="flex items-center">
      <button className="p-2 rounded-full hover:bg-brand-light-gray mr-4">
        <Bell size={20} className="text-brand-text" />
      </button>
      <div className="flex items-center">
        <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center font-bold">TP</div>
        <div className="ml-3 hidden sm:block">
          <p className="font-semibold">Spandan Marathe</p>
          <p className="text-sm text-brand-text-light">example@gmail.com</p>
        </div>
        <ChevronDown size={20} className="ml-2 text-brand-text-light" />
      </div>
    </div>
  </header>
);

// 3. Portfolio Carousel Component
const PortfolioCarousel = () => (
  <div className="mb-6">
    <h2 className="text-xl font-semibold mb-4">Your Stock Portfolio</h2>
    <div className="relative">
      <div className="flex space-x-4 overflow-x-auto pb-4 -mb-4">
        {portfolioData.map((stock, index) => (
          <div key={index} className="bg-brand-gray p-4 rounded-lg flex-shrink-0 w-60">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center font-bold text-sm">A</div>
              <div className="ml-2">
                <p className="font-semibold text-sm">{stock.name}</p>
                <p className="text-xs text-brand-text-light">{stock.ticker}</p>
              </div>
              <p className={`ml-auto text-sm font-semibold ${stock.change.startsWith('+') ? 'text-brand-green' : 'text-red-500'}`}>{stock.change}</p>
            </div>
            <p className="text-lg font-bold">Portfolio</p>
            <p className="text-2xl font-bold mb-2">${stock.value}</p>
            <div style={{ height: '40px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData.slice(0, 5)} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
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
          </div>
        ))}
      </div>
       <button className="absolute right-0 top-1/2 -translate-y-1/2 transform bg-white/10 backdrop-blur-sm rounded-full p-2 -mr-4">
        <ChevronRight size={24} />
      </button>
    </div>
  </div>
);

// 4. Stock Chart Component
const StockChart = () => {
    const CustomTooltip = ({ active, payload, label }) => {
      if (active && payload && payload.length) {
        return (
          <div className="bg-black/80 text-white p-3 rounded-lg border border-brand-border">
            <p className="label text-sm">{`Oct 25, 5:26:38PM`}</p>
            <p className="intro font-bold text-lg">{`4,487.90`}</p>
          </div>
        );
      }
      return null;
    };

    return (
    <div className="bg-brand-gray p-6 rounded-lg mb-6">
      <div className="flex flex-wrap items-center justify-between mb-4">
        <div className="flex items-center">
            <div className="w-10 h-10 bg-brand-blue rounded-md flex items-center justify-center text-white font-bold">S&P</div>
            <h3 className="text-2xl font-semibold ml-4">S&P 500</h3>
        </div>
        <div className="flex items-center space-x-2 bg-brand-light-gray p-1 rounded-lg">
            {['1d', '5d', '1m', '6m', '1y', '5y', 'Max'].map(t => (
                <button key={t} className={`px-3 py-1 text-sm rounded-md ${t === '6m' ? 'bg-brand-dark' : 'text-brand-text-light'}`}>{t}</button>
            ))}
        </div>
      </div>
      <div className="flex items-baseline mb-2">
        <p className="text-4xl font-bold">4,566.48</p>
        <p className="text-brand-green ml-4">+1.66%</p>
      </div>
      <p className="text-sm text-brand-text-light mb-4">Oct 25, 5:26:38PM UTC-4. INDEXSP. Disclaimer</p>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3FB950" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3FB950" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#8B949E" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8B949E" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 100', 'dataMax + 100']} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#C9D1D9', strokeWidth: 1, strokeDasharray: '3 3' }} />
            <Area type="monotone" dataKey="value" stroke="#3FB950" strokeWidth={2} fillOpacity={1} fill="url(#chartGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
    )
};

// 5. Stock Details Component
const StockDetails = () => {
    const details = [
        { label: 'Previous Close', value: '4,566.48'},
        { label: 'Day Range', value: '4,533.94 - 4,598.53'},
        { label: 'Year Range', value: '3,233.94 - 4,598.53'},
        { label: 'Market Cap', value: '$40.3 T USD'},
        { label: 'Volume', value: '2,924,798'},
        { label: 'Dividend Yield', value: '1.42%'},
        { label: 'P/E Ratio', value: '31.08'},
        { label: 'Previous Close', value: 'INDEX'},
    ]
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
        <div key={item.label} className="flex justify-between items-center py-3 border-b border-brand-border">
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

// --- Main App Component ---
export default function App() {
  return (
    <div className="flex h-screen bg-brand-dark text-brand-text font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <PortfolioCarousel />
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-grow">
              <h2 className="text-xl font-semibold mb-4">Stock Watchlists</h2>
              <StockChart />
            </div>
            <StockDetails />
          </div>
        </main>
      </div>
    </div>
  );
}
