import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { targetVsRealityData, targetVsRealityStats } from '../content';

const TargetVsReality = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Target vs Reality</h2>

      <div className="h-36 sm:h-40">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <BarChart data={targetVsRealityData} margin={{ top: 5, right: 0, left: -10, bottom: 5 }} barGap={1}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 9 }}
              interval={0}
            />
            <YAxis hide />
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
            <Bar
              dataKey="reality"
              fill="#4bb58d"
              radius={[2, 2, 0, 0]}
              barSize={8}
              isAnimationActive={true}
              animationDuration={1200}
              animationBegin={0}
              animationEasing="ease-out"
            />
            <Bar
              dataKey="target"
              fill="#ffcf00"
              radius={[2, 2, 0, 0]}
              barSize={8}
              isAnimationActive={true}
              animationDuration={1200}
              animationBegin={200}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 ${targetVsRealityStats.reality.bgColor} rounded-lg flex items-center justify-center`}>
            <svg className={`w-4 h-4 ${targetVsRealityStats.reality.color}`} viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500">{targetVsRealityStats.reality.label}</p>
            <p className="text-xs text-gray-400">{targetVsRealityStats.reality.sublabel}</p>
          </div>
          <p className={`text-sm font-bold ${targetVsRealityStats.reality.color}`}>{targetVsRealityStats.reality.value}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 ${targetVsRealityStats.target.bgColor} rounded-lg flex items-center justify-center`}>
            <svg className={`w-4 h-4 ${targetVsRealityStats.target.color}`} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2v20M2 12h20"/>
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500">{targetVsRealityStats.target.label}</p>
            <p className="text-xs text-gray-400">{targetVsRealityStats.target.sublabel}</p>
          </div>
          <p className={`text-sm font-bold ${targetVsRealityStats.target.color}`}>{targetVsRealityStats.target.value}</p>
        </div>
      </div>
    </div>
  );
};

export default TargetVsReality;
