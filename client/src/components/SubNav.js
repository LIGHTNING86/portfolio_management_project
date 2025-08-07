import React from 'react';
import { NavLink } from 'react-router-dom';

const SubNav = () => {
  const navLinks = [
    { name: 'Explore', path: '/dashboard' },
    { name: 'Holdings', path: '/holdings' },
    { name: 'Orders', path: '/orders' },
    { name: 'Watchlist', path: '/watchlist' },
  ];

  return (
    <div className="bg-brand-dark border-b border-brand-border px-6">
      <nav className="flex space-x-8">
        {navLinks.map(link => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `py-3 font-semibold transition-colors border-b-2
              ${isActive
                ? 'text-brand-blue border-brand-blue'
                : 'text-brand-text-light border-transparent hover:text-white'}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default SubNav;