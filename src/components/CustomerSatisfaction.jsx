import React from 'react';
import { customerSatisfactionData } from '../content';

const CustomerSatisfaction = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Customer Satisfaction</h2>

      <div className="flex-1 flex items-center justify-center min-h-[120px] sm:min-h-[150px]">
        <svg viewBox="0 0 300 120" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="yellowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <path
            d="M0,80 Q30,70 60,75 T120,65 T180,70 T240,60 T300,65 L300,120 L0,120 Z"
            fill="url(#yellowGradient)"
          />
          <path
            d="M0,80 Q30,70 60,75 T120,65 T180,70 T240,60 T300,65"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.5"
          />

          <path
            d="M0,60 Q30,45 60,50 T120,35 T180,45 T240,30 T300,40 L300,120 L0,120 Z"
            fill="url(#cyanGradient)"
          />
          <path
            d="M0,60 Q30,45 60,50 T120,35 T180,45 T240,30 T300,40"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${customerSatisfactionData.lastMonth.color}`}></span>
          <span className="text-xs sm:text-sm text-gray-500">{customerSatisfactionData.lastMonth.label}</span>
          <span className="text-sm sm:text-base font-semibold text-gray-800">{customerSatisfactionData.lastMonth.value}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${customerSatisfactionData.thisMonth.color}`}></span>
          <span className="text-xs sm:text-sm text-gray-500">{customerSatisfactionData.thisMonth.label}</span>
          <span className="text-sm sm:text-base font-semibold text-gray-800">{customerSatisfactionData.thisMonth.value}</span>
        </div>
      </div>
    </div>
  );
};

export default CustomerSatisfaction;
