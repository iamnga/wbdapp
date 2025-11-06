import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="h-[70px] bg-white border-b border-vib-blue-ultralight flex items-center justify-between px-6 shadow-sm">
      {/* Left side - Logo and Title */}
      <div className="flex items-center gap-4">
        {/* VIB Logo */}
        <div className="flex items-center gap-2">
          <div className="relative">
            {/* Butterfly wing effect */}
            <div className="w-10 h-10 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-vib-orange to-vib-orange-light rounded-full opacity-80 transform -rotate-12"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-vib-orange-light to-vib-orange rounded-full opacity-60 transform rotate-12"></div>
            </div>
            {/* VIB Text */}
            <div className="absolute -bottom-1 left-0 right-0 text-center">
              <span className="text-vib-blue font-bold text-xs">VIB</span>
            </div>
          </div>
        </div>
        <div className="border-l border-gray-300 h-8"></div>
        <h1 className="text-xl font-semibold text-gray-800">
          VIB Project Management System
        </h1>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Search className="w-5 h-5 text-gray-600" />
        </button>

        {/* Notifications */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-vib-orange rounded-full"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pl-3 border-l border-gray-300">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-800">Nguyen Van A</p>
            <p className="text-xs text-gray-500">Project Manager</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vib-blue to-vib-blue-dark flex items-center justify-center text-white font-semibold">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
