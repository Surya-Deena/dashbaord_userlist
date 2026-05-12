import React from 'react';
import { Chart } from 'react-google-charts';
import { salesMappingData } from '../content';

const SalesMapping = () => {
  const options = {
    colorAxis: {
      colors: ['#ff9418', '#f64e5f', '#884dff', '#00E097', '#20a2ff'],
    },
    backgroundColor: 'transparent',
    datalessRegionColor: '#E5E7EB',
    defaultColor: '#E5E7EB',
    legend: 'none',
    tooltip: {
      trigger: 'focus',
    },
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Sales Mapping by Country</h2>

      <div className="flex-1 flex items-center justify-center min-h-[180px]">
        <Chart
          chartType="GeoChart"
          width="100%"
          height="100%"
          data={salesMappingData}
          options={options}
        />
      </div>
    </div>
  );
};

export default SalesMapping;
