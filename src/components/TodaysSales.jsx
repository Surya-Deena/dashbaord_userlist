import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { todaysSalesData } from '../content';

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
    const duration = 1000;
    const steps = 30;
    const stepValue = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  if (value.includes('k')) {
    return <span className="animate-countUp">${displayValue >= 1000 ? (displayValue / 1000).toFixed(0) + 'k' : displayValue < 1000 && displayValue > 0 ? '1k' : '0'}</span>;
  }

  return <span className="animate-countUp">{displayValue}</span>;
};

const statIcons = {
  'total-sales': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm16 16V5H5v14h14zM7 10h2v7H7v-7zm4-3h2v10h-2V7zm4 6h2v4h-2v-4z"/>
    </svg>
  ),
  'total-order': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7v-7zm4-3h2v10h-2V7zm4 6h2v4h-2v-4z"/>
    </svg>
  ),
  'product-sold': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
    </svg>
  ),
  'new-customers': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
    </svg>
  ),
};

const TodaysSales = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Today's Sales</h2>
          <p className="text-sm text-gray-500">Sales Summery</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors self-start sm:self-auto">
          <Download size={16} />
          Export
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {todaysSalesData.map((stat, index) => (
          <div
            key={stat.id}
            className={`${stat.bgColor} rounded-xl p-3 sm:p-4 transform transition-all duration-300 hover:scale-105`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-8 h-8 sm:w-10 sm:h-10 ${stat.iconBg} rounded-full flex items-center justify-center text-white mb-3`}>
              {statIcons[stat.id]}
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
              <AnimatedNumber value={stat.value} />
            </p>
            <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
            <p className="text-xs text-green-600">{stat.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodaysSales;
