import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { customerSatisfactionData } from '../content';

const chartData = [
  { lastMonth: 24, thisMonth: 51 },
  { lastMonth: 37, thisMonth: 69 },
  { lastMonth: 15, thisMonth: 42 },
  { lastMonth: 48, thisMonth: 73 },
  { lastMonth: 29, thisMonth: 54 },
  { lastMonth: 41, thisMonth: 77 },
  { lastMonth: 18, thisMonth: 39 },
  { lastMonth: 52, thisMonth: 88 },
  { lastMonth: 33, thisMonth: 57 },
  { lastMonth: 27, thisMonth: 63 },
  { lastMonth: 44, thisMonth: 71 },
  { lastMonth: 36, thisMonth: 68 }
];

const CustomerSatisfaction = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Customer Satisfaction</h2>

      <div className="flex-1 min-h-[120px] sm:min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLastMonth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#20a2ff" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#20a2ff" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="colorThisMonth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E097" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00E097" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value, name) => [
                `$${value}`,
                name === 'lastMonth' ? 'Last Month' : 'This Month'
              ]}
            />
            <Area
              type="monotone"
              dataKey="lastMonth"
              stroke="#20a2ff"
              strokeWidth={2.5}
              fill="url(#colorLastMonth)"
              dot={{ fill: '#20a2ff', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: '#20a2ff', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={1500}
              animationBegin={0}
            />
            <Area
              type="monotone"
              dataKey="thisMonth"
              stroke="#00E097"
              strokeWidth={2.5}
              fill="url(#colorThisMonth)"
              dot={{ fill: '#00E097', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: '#00E097', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={1500}
              animationBegin={300}
            />
          </AreaChart>
        </ResponsiveContainer>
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
