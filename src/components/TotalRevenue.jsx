import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { totalRevenueData, totalRevenueLegend } from '../content';

const TotalRevenue = () => {
  const CustomLegend = () => (
    <div className="flex justify-center gap-6 mt-4 text-xs">
      {totalRevenueLegend.map((item) => (
        <div key={item.key} className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
          <span className="text-gray-600">{item.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Total Revenue</h2>

      <div className="h-56 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={totalRevenueData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              interval={0}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, '']}
            />
            {totalRevenueLegend.map((item, index) => (
              <Bar
                key={item.key}
                dataKey={item.key}
                fill={item.fill}
                radius={[4, 4, 0, 0]}
                barSize={12}
                isAnimationActive={true}
                animationDuration={1200}
                animationBegin={index * 300}
                animationEasing="ease-out"
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <CustomLegend />
    </div>
  );
};

export default TotalRevenue;
