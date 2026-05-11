export const sidebarMenuItems = [
  { id: 'dashboard', label: 'Dashboard', path: '/' },
  { id: 'leaderboard', label: 'Leaderboard', path: '/leaderboard' },
  { id: 'order', label: 'Order', path: '/order' },
  { id: 'products', label: 'Products', path: '/products' },
  { id: 'sales-report', label: 'Sales Report', path: '/sales-report' },
  { id: 'messages', label: 'Messages', path: '/messages' },
  { id: 'settings', label: 'Settings', path: '/settings' },
];

export const sidebarProCard = {
  title: 'Dabang Pro',
  description: 'Get access to all features on tetumbas',
  buttonText: 'Get Pro',
};

// Header Content
export const languages = [
  { code: 'en', name: 'Eng (US)', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
];

export const userProfile = {
  name: 'Musfiq',
  role: 'Admin',
  email: 'musfiq@example.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
};

export const profileMenuItems = [
  { id: 'profile', label: 'My Profile', path: '/profile' },
  { id: 'settings', label: 'Settings', path: '/settings' },
  { id: 'help', label: 'Help Center', path: '/help' },
  { id: 'signout', label: 'Sign Out', path: null, danger: true },
];

// Today's Sales Data
export const todaysSalesData = [
  {
    id: 'total-sales',
    value: '$1k',
    label: 'Total Sales',
    change: '+8% from yesterday',
    bgColor: 'bg-pink-100',
    iconColor: 'text-pink-500',
    iconBg: 'bg-pink-500',
  },
  {
    id: 'total-order',
    value: '300',
    label: 'Total Order',
    change: '+5% from yesterday',
    bgColor: 'bg-orange-100',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-400',
  },
  {
    id: 'product-sold',
    value: '5',
    label: 'Product Sold',
    change: '+1,2% from yesterday',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-500',
    iconBg: 'bg-green-400',
  },
  {
    id: 'new-customers',
    value: '8',
    label: 'New Customers',
    change: '0,5% from yesterday',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-400',
  },
];

// Visitor Insights Data
export const visitorInsightsData = [
  { month: 'Jan', loyal: 280, new: 200, unique: 250 },
  { month: 'Feb', loyal: 320, new: 280, unique: 290 },
  { month: 'Mar', loyal: 350, new: 250, unique: 320 },
  { month: 'Apr', loyal: 300, new: 220, unique: 280 },
  { month: 'May', loyal: 280, new: 200, unique: 260 },
  { month: 'Jun', loyal: 320, new: 260, unique: 300 },
  { month: 'Jul', loyal: 380, new: 300, unique: 340 },
  { month: 'Aug', loyal: 350, new: 280, unique: 320 },
  { month: 'Sept', loyal: 300, new: 240, unique: 280 },
  { month: 'Oct', loyal: 340, new: 280, unique: 310 },
  { month: 'Nov', loyal: 380, new: 320, unique: 350 },
  { month: 'Des', loyal: 400, new: 340, unique: 370 },
];

export const visitorInsightsLegend = [
  { key: 'loyal', label: 'Loyal Customers', color: 'bg-indigo-500', stroke: '#6366f1' },
  { key: 'new', label: 'New Customers', color: 'bg-cyan-400', stroke: '#22d3ee' },
  { key: 'unique', label: 'Unique Customers', color: 'bg-green-400', stroke: '#4ade80' },
];

// Total Revenue Data
export const totalRevenueData = [
  { day: 'Monday', online: 12000, offline: 8000 },
  { day: 'Tuesday', online: 18000, offline: 12000 },
  { day: 'Wednesday', online: 14000, offline: 9000 },
  { day: 'Thursday', online: 16000, offline: 11000 },
  { day: 'Friday', online: 10000, offline: 7000 },
  { day: 'Saturday', online: 19000, offline: 14000 },
  { day: 'Sunday', online: 15000, offline: 10000 },
];

export const totalRevenueLegend = [
  { key: 'online', label: 'Online Sales', color: 'bg-indigo-500', fill: '#6366f1' },
  { key: 'offline', label: 'Offline Sales', color: 'bg-cyan-400', fill: '#22d3ee' },
];

// Customer Satisfaction Data
export const customerSatisfactionData = {
  lastMonth: { label: 'Last Month', value: '$3,004', color: 'bg-yellow-400' },
  thisMonth: { label: 'This Month', value: '$4,504', color: 'bg-cyan-400' },
};

// Target vs Reality Data
export const targetVsRealityData = [
  { month: 'Jan', reality: 7500, target: 10000 },
  { month: 'Feb', reality: 8500, target: 11000 },
  { month: 'Mar', reality: 6000, target: 9500 },
  { month: 'Apr', reality: 9000, target: 12000 },
  { month: 'May', reality: 7000, target: 10500 },
  { month: 'Jun', reality: 8000, target: 11500 },
  { month: 'July', reality: 6500, target: 9000 },
];

export const targetVsRealityStats = {
  reality: { label: 'Reality Sales', sublabel: 'Global', value: '8,823', color: 'text-green-500', bgColor: 'bg-green-100' },
  target: { label: 'Target Sales', sublabel: 'Commercial', value: '12,122', color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
};

// Top Products Data
export const topProductsData = [
  { id: '01', name: 'Home Decor Range', popularity: 45, sales: 45, color: 'bg-indigo-500', badgeColor: 'bg-indigo-100 text-indigo-600' },
  { id: '02', name: 'Disney Princess Pink Bag 18\'', popularity: 29, sales: 29, color: 'bg-green-400', badgeColor: 'bg-green-100 text-green-600' },
  { id: '03', name: 'Bathroom Essentials', popularity: 18, sales: 18, color: 'bg-yellow-400', badgeColor: 'bg-yellow-100 text-yellow-600' },
  { id: '04', name: 'Apple Smartwatches', popularity: 25, sales: 25, color: 'bg-red-400', badgeColor: 'bg-red-100 text-red-600' },
];

// Sales Mapping Data
export const salesMappingData = [
  ['Country', 'Sales'],
  ['United States', 1200],
  ['Brazil', 800],
  ['China', 1100],
  ['India', 600],
  ['Australia', 500],
  ['Germany', 400],
  ['France', 350],
];

// Volume vs Service Data
export const volumeVsServiceData = [
  { name: '1', volume: 120, services: 80 },
  { name: '2', volume: 150, services: 95 },
  { name: '3', volume: 130, services: 85 },
  { name: '4', volume: 170, services: 110 },
  { name: '5', volume: 145, services: 90 },
  { name: '6', volume: 180, services: 115 },
  { name: '7', volume: 140, services: 60 },
];

export const volumeVsServiceStats = {
  volume: { label: 'Volume', value: 1135, color: 'bg-blue-500', fill: '#3B82F6' },
  services: { label: 'Services', value: 635, color: 'bg-green-500', fill: '#22C55E' },
};
