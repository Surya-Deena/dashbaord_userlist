import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { visitorInsightsData, visitorInsightsLegend } from '../content';

const VisitorInsights = () => {
  const CustomLegend = () => (
    <div className="flex flex-wrap justify-center gap-4 mt-2 text-xs">
      {visitorInsightsLegend.map((item) => (
        <div key={item.key} className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
          <span className="text-gray-600">{item.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm h-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">Visitor Insights</h2>

      <div className="h-36 sm:h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={visitorInsightsData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 9 }}
              interval={0}
              angle={-45}
              textAnchor="end"
              height={35}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              domain={[0, 400]}
              ticks={[100, 200, 300, 400]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            {visitorInsightsLegend.map((item, index) => (
              <Line
                key={item.key}
                type="monotone"
                dataKey={item.key}
                stroke={item.stroke}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                isAnimationActive={true}
                animationDuration={1500}
                animationBegin={index * 300}
                animationEasing="ease-out"
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <CustomLegend />
    </div>
  );
};

export default VisitorInsights;
