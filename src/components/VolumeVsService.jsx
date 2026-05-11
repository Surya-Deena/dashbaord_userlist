import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { volumeVsServiceData, volumeVsServiceStats } from '../content';

const AnimatedCounter = ({ value, duration = 1000 }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const steps = 30;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
};

const VolumeVsService = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Volume vs Service Level</h2>

      {/* Stacked Column Chart */}
      <div className="flex-1 min-h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={volumeVsServiceData} barCategoryGap="25%">
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar
              dataKey="volume"
              stackId="stack"
              fill={volumeVsServiceStats.volume.fill}
              radius={[0, 0, 0, 0]}
              isAnimationActive={true}
              animationDuration={1200}
              animationBegin={0}
              animationEasing="ease-out"
            />
            <Bar
              dataKey="services"
              stackId="stack"
              fill={volumeVsServiceStats.services.fill}
              radius={[4, 4, 0, 0]}
              isAnimationActive={true}
              animationDuration={1200}
              animationBegin={200}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend & Stats */}
      <div className="flex justify-center gap-8 sm:gap-12 mt-4 pt-4 border-t border-gray-100">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className={`w-2.5 h-2.5 rounded-full ${volumeVsServiceStats.volume.color}`}></span>
            <span className="text-sm text-gray-500">{volumeVsServiceStats.volume.label}</span>
          </div>
          <p className="text-xl font-bold text-gray-800">
            <AnimatedCounter value={volumeVsServiceStats.volume.value} duration={1200} />
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className={`w-2.5 h-2.5 rounded-full ${volumeVsServiceStats.services.color}`}></span>
            <span className="text-sm text-gray-500">{volumeVsServiceStats.services.label}</span>
          </div>
          <p className="text-xl font-bold text-gray-800">
            <AnimatedCounter value={volumeVsServiceStats.services.value} duration={1200} />
          </p>
        </div>
      </div>
    </div>
  );
};

export default VolumeVsService;
