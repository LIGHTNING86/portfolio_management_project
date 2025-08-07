import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, BookOpen, Star, HelpCircle, Users } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, name: 'Dashboard', path: '/dashboard' },
    { icon: Briefcase, name: 'Holdings', path: '/holdings' },
    { icon: BookOpen, name: 'Orders', path: '/orders' },
    { icon: Star, name: 'Watchlist', path: '/watchlist' },
  ];
  
  // MODIFIED: This now uses NavLink to go to the /help route
  const supportItems = [
      {icon: Users, name: 'Community', path: '/community'}, // Assuming a future community page
      {icon: HelpCircle, name: 'Help & Support', path: '/help'}
    ];

  return (
    <aside className="w-64 bg-brand-gray text-brand-text p-4 flex-shrink-0 hidden md:flex flex-col">
      <div className="flex items-center mb-8">
        <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center font-bold">A</div>
        <span className="ml-3 text-lg font-semibold">Acunetix</span>
      </div>
      
      <nav className="flex-grow">
        <ul>
          {menuItems.map(item => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `flex items-center p-2 rounded-lg mb-1 ${isActive ? 'bg-brand-light-gray text-white' : 'hover:bg-brand-light-gray text-brand-text-light'}`}
              >
                <item.icon size={20} />
                <span className="ml-3">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h3 className="text-xs text-brand-text-light uppercase tracking-wider mb-2">Support</h3>
        <ul>
            {supportItems.map(item => (
                 <li key={item.name}>
                    <NavLink to={item.path} className={({ isActive }) => `flex items-center p-2 rounded-lg mb-1 ${isActive ? 'bg-brand-light-gray text-white' : 'hover:bg-brand-light-gray text-brand-text-light'}`}>
                        <item.icon size={20} />
                        <span className="ml-3">{item.name}</span>
                    </NavLink>
                </li>
            ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;