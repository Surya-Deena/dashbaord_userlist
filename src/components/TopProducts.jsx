import React from 'react';
import { topProductsData } from '../content';

const TopProducts = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[280px]">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b border-gray-100">
              <th className="pb-3 font-medium">#</th>
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium hidden sm:table-cell">Popularity</th>
              <th className="pb-3 font-medium text-right">Sales</th>
            </tr>
          </thead>
          <tbody>
            {topProductsData.map((product) => (
              <tr key={product.id} className="border-b border-gray-50 last:border-0">
                <td className="py-3 text-sm text-gray-600">{product.id}</td>
                <td className="py-3 text-sm text-gray-800 font-medium pr-4">{product.name}</td>
                <td className="py-3 hidden sm:table-cell">
                  <div className="w-24 lg:w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${product.color} rounded-full transition-all duration-500`}
                      style={{ width: `${product.popularity}%` }}
                    ></div>
                  </div>
                </td>
                <td className="py-3 text-right">
                  <span className={`inline-flex items-center justify-center px-2 py-1 text-xs font-semibold rounded-full ${product.badgeColor}`}>
                    {product.sales}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopProducts;
