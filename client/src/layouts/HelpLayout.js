import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Search, LifeBuoy, BookOpen, MessageSquare } from 'lucide-react';

const HelpLayout = () => {
  return (
    <div className="bg-brand-dark text-brand-text font-sans min-h-screen">
      <header className="bg-brand-gray border-b border-brand-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center">
            <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center font-bold">A</div>
            <span className="ml-3 text-lg font-bold text-white">Acunetix Help</span>
          </Link>
          <div className="flex items-center bg-brand-light-gray rounded-lg px-3 py-2 w-full max-w-sm">
            <Search size={20} className="text-brand-text-light" />
            <input type="text" placeholder="Search for help..." className="bg-transparent ml-2 w-full text-brand-text focus:outline-none" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center space-x-8 border-b border-brand-border mb-8">
          <NavLink to="/help" end className={({isActive}) => `flex items-center space-x-2 py-3 font-semibold transition-colors border-b-2 ${isActive ? 'text-brand-blue border-brand-blue' : 'text-brand-text-light border-transparent hover:text-white'}`}>
            <LifeBuoy size={20} />
            <span>Help Center</span>
          </NavLink>
          <NavLink to="/help/faq" className={({isActive}) => `flex items-center space-x-2 py-3 font-semibold transition-colors border-b-2 ${isActive ? 'text-brand-blue border-brand-blue' : 'text-brand-text-light border-transparent hover:text-white'}`}>
            <MessageSquare size={20} />
            <span>FAQs</span>
          </NavLink>
          <NavLink to="/help/blog" className={({isActive}) => `flex items-center space-x-2 py-3 font-semibold transition-colors border-b-2 ${isActive ? 'text-brand-blue border-brand-blue' : 'text-brand-text-light border-transparent hover:text-white'}`}>
            <BookOpen size={20} />
            <span>Blog</span>
          </NavLink>
        </div>
        
        {/* Page content is rendered here */}
        <Outlet />
      </div>
    </div>
  );
};

export default HelpLayout;