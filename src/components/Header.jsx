import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Bell, ChevronDown, Menu, User, Settings, HelpCircle, LogOut } from 'lucide-react';
import { languages, userProfile, profileMenuItems, sidebarMenuItems } from '../content';

const Header = ({ onMenuToggle }) => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const location = useLocation();

  const languageRef = useRef(null);
  const profileRef = useRef(null);

  const menuIcons = {
    profile: User,
    settings: Settings,
    help: HelpCircle,
    signout: LogOut,
  };

  const getPageTitle = () => {
    const currentPath = location.pathname;

    const sidebarItem = sidebarMenuItems.find(item => item.path === currentPath);
    if (sidebarItem) {
      return sidebarItem.label;
    }

    const profileItem = profileMenuItems.find(item => item.path === currentPath);
    if (profileItem) {
      return profileItem.label;
    }

    if (currentPath !== '/') {
      return 'Page Not Found';
    }
    return 'Dashboard';
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setIsLanguageOpen(false);
  };

  return (
    <header className="bg-transparent px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden p-2 text-gray-600 hover:bg-white/50 rounded-lg"
            onClick={onMenuToggle}
          >
            <Menu size={22} />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">{getPageTitle()}</h1>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search here..."
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-400 text-sm shadow-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative hidden sm:block" ref={languageRef}>
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-white/50 rounded-lg transition-colors"
            >
              <span className="text-lg">{selectedLanguage.flag}</span>
              <span className="text-sm font-medium hidden md:inline">{selectedLanguage.name}</span>
              <ChevronDown
                size={16}
                className={`hidden md:block transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isLanguageOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fadeIn">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageSelect(language)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                      selectedLanguage.code === language.code ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700'
                    }`}
                  >
                    <span className="text-lg">{language.flag}</span>
                    <span className="font-medium">{language.name}</span>
                    {selectedLanguage.code === language.code && (
                      <svg className="w-4 h-4 ml-auto text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="relative p-2 text-gray-600 hover:bg-white/50 rounded-lg transition-colors">
            <Bell size={22} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-yellow-400 rounded-full ring-2 ring-green-50"></span>
          </button>

          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-gray-200 hover:bg-white/30 rounded-lg py-1 pr-2 transition-colors"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-white shadow-sm">
                <img
                  src={userProfile.avatar}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold text-gray-800">{userProfile.name}</p>
                <p className="text-xs text-gray-500">{userProfile.role}</p>
              </div>
              <ChevronDown
                size={16}
                className={`text-gray-400 hidden sm:block transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fadeIn">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={userProfile.avatar}
                        alt="User"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{userProfile.name}</p>
                      <p className="text-xs text-gray-500">{userProfile.email}</p>
                    </div>
                  </div>
                </div>

                <div className="py-2">
                  {profileMenuItems.map((item) => {
                    const IconComponent = menuIcons[item.id];
                    const className = `w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                      item.danger
                        ? 'text-red-600 hover:bg-red-50'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`;

                    if (item.path) {
                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          onClick={() => setIsProfileOpen(false)}
                          className={className}
                        >
                          <IconComponent size={18} />
                          <span className="font-medium">{item.label}</span>
                        </Link>
                      );
                    }

                    return (
                      <button
                        key={item.id}
                        onClick={() => setIsProfileOpen(false)}
                        className={className}
                      >
                        <IconComponent size={18} />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="md:hidden mt-4">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search here..."
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-400 text-sm shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
