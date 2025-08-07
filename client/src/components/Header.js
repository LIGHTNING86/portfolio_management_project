import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const Header = () => (
  <header className="flex items-center justify-between p-4 bg-brand-dark border-b border-brand-border flex-shrink-0">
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

export default Header;