import React from 'react';
import TodaysSales from '../components/TodaysSales';
import VisitorInsights from '../components/VisitorInsights';
import TotalRevenue from '../components/TotalRevenue';
import CustomerSatisfaction from '../components/CustomerSatisfaction';
import TargetVsReality from '../components/TargetVsReality';
import TopProducts from '../components/TopProducts';
import SalesMapping from '../components/SalesMapping';
import VolumeVsService from '../components/VolumeVsService';

const DashboardHome = () => {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <div className="xl:col-span-7">
          <TodaysSales />
        </div>
        <div className="xl:col-span-5">
          <VisitorInsights />
        </div>
      </div>

      {/* Row 2: Total Revenue + Customer Satisfaction + Target vs Reality */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <div className="md:col-span-2 xl:col-span-5">
          <TotalRevenue />
        </div>
        <div className="xl:col-span-4">
          <CustomerSatisfaction />
        </div>
        <div className="xl:col-span-3">
          <TargetVsReality />
        </div>
      </div>

      {/* Row 3: Top Products + Sales Mapping + Volume vs Service */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 sm:gap-6">
        <div className="md:col-span-1 xl:col-span-5">
          <TopProducts />
        </div>
        <div className="md:col-span-1 xl:col-span-4">
          <SalesMapping />
        </div>
        <div className="md:col-span-2 xl:col-span-3">
          <VolumeVsService />
        </div>
      </div>
    </>
  );
};

export default DashboardHome;
