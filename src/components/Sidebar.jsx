import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Package,
  TrendingUp,
  MessageSquare,
  Users,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { sidebarMenuItems, sidebarProCard } from '../content';

const Sidebar = ({ isOpen, onToggle }) => {
  const menuIcons = {
    dashboard: LayoutDashboard,
    leaderboard: BarChart3,
    order: ShoppingCart,
    products: Package,
    'sales-report': TrendingUp,
    messages: MessageSquare,
    // users: Users,
    settings: Settings,
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside className={`
        fixed lg:sticky inset-y-0 left-0 z-50
        w-[240px] xs:w-[220px] bg-white h-screen flex flex-col
        transform transition-transform duration-300 ease-in-out
        shadow-lg lg:shadow-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <button
          className="lg:hidden absolute top-4 right-4 p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
          onClick={onToggle}
        >
          <X size={20} />
        </button>

        <div className="p-5 pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5d60ef] rounded-xl flex items-center justify-center shadow-md">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-800">Dabang</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <ul className="space-y-1">
            {sidebarMenuItems.map((item) => {
              const IconComponent = menuIcons[item.id];
              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={() => {
                      if (window.innerWidth < 1024) {
                        onToggle();
                      }
                    }}
                    className={({ isActive }) =>
                      `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        isActive
                          ? 'bg-[#5d60ef] text-white shadow-md shadow-indigo-200'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`
                    }
                  >
                    <IconComponent size={20} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <LogOut size={20} />
              <span className="font-medium text-sm">Sign Out</span>
            </button>
          </div>
        </nav>

        <div className="p-5 m-3 mb-6 rounded-2xl text-white bg-gradient-to-br from-indigo-500 via-blue-500 to-indigo-600 relative overflow-hidden">

  {/* soft background circles like in image */}
  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full" />

  <div className="relative z-10 flex flex-col items-center text-center">

    {/* icon */}
    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-indigo-600">
        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>

    {/* title */}
    <h3 className="font-semibold text-lg mb-1">
      {sidebarProCard.title}
    </h3>

    {/* description */}
    <p className="text-xs text-white/80 mb-4">
      {sidebarProCard.description}
    </p>

    {/* button */}
    <button className="w-full py-2 bg-white text-indigo-600 rounded-lg font-semibold text-sm hover:bg-gray-100 transition">
      {sidebarProCard.buttonText}
    </button>

  </div>
</div>
      </aside>
    </>
  );
};

export default Sidebar;
