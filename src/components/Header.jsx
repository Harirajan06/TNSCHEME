import React, { useState } from 'react';
import { Search, Globe, User, LogOut } from 'lucide-react';
import { t } from '../translations';

export default function Header({ language, toggleLanguage, onSearch, user, onLoginClick, onSignOut }) {
  const [searchInput, setSearchInput] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const lang = t[language];

  const handleSearchSubmit = () => {
    if (searchInput.trim() && onSearch) {
      onSearch(searchInput.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearchSubmit();
  };

  // Get display name from email or user metadata
  const displayName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'User';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className="fixed top-0 w-full bg-white shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left: Logo & Title */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center mr-3 shadow-sm border border-yellow-400">
              <span className="text-[#003366] font-bold text-lg leading-none">TN</span>
            </div>
            <div>
              <h1 className="text-[#003366] font-bold text-lg leading-tight uppercase tracking-wide">
                {lang.title}
              </h1>
              <p className="text-xs text-gray-500 font-tamil font-medium">{lang.subtitle}</p>
            </div>
          </div>

          {/* Center: Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full group">
              <div
                className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
                onClick={handleSearchSubmit}
              >
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-[#003366] hover:text-[#003366] transition-colors" />
              </div>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#FFD700]/50 focus:border-[#003366] sm:text-sm transition-all duration-300 shadow-sm"
                placeholder={lang.searchPlaceholder || "Search schemes using AI..."}
              />
            </div>
          </div>

          {/* Right: Language + Auth */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="hidden sm:flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button
                onClick={toggleLanguage}
                className="p-2 text-gray-500 hover:text-[#003366] hover:bg-gray-50 rounded-full transition-colors flex items-center justify-center"
                title="Toggle Language"
              >
                <Globe className="h-4 w-4" />
                <span className="ml-1 text-xs font-semibold">{language === 'en' ? 'EN | தமிழ்' : 'தமிழ் | EN'}</span>
              </button>
            </div>

            {user ? (
              /* Logged-in: Avatar + dropdown */
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(prev => !prev)}
                  className="flex items-center gap-2 bg-[#003366] text-white pl-1 pr-4 py-1 rounded-full hover:bg-[#002244] transition-all shadow-md"
                >
                  <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center">
                    <span className="text-[#003366] font-bold text-sm">{initials}</span>
                  </div>
                  <span className="text-sm font-semibold hidden sm:block max-w-[100px] truncate">{displayName}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                    <button
                      onClick={() => { setShowUserMenu(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <User className="w-4 h-4" /> View Profile
                    </button>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={() => { onSignOut(); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Not logged in: Citizen Login button */
              <button
                onClick={onLoginClick}
                className="flex items-center space-x-2 bg-[#003366] text-white px-4 py-2 rounded-full hover:bg-[#002244] transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transform hover:-translate-y-0.5"
              >
                <User className="h-4 w-4" />
                <span className="text-sm font-semibold">{lang.citizenLogin || 'Citizen Login'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
