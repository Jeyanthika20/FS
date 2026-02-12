// import { useState, useEffect } from 'react';
// import DashboardLayout from '../../components/layout/DashboardLayout';
// import { analyticsService } from '../../services/authService';
// import { formatCurrency } from '../../utils/helpers';
// import { TrendingUp, Package, ShoppingCart, DollarSign, BarChart3 } from 'lucide-react';

// const FarmerAnalytics = () => {
//   const [analytics, setAnalytics] = useState({
//     total_products: 24,
//     active_orders: 12,
//     total_revenue: 145000,
//     delivered_orders: 38,
//     total_orders: 52,
//   });
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     analyticsService.getFarmerAnalytics()
//       .then(res => { setAnalytics(res.data); setLoading(false); })
//       .catch(() => setLoading(false));
//   }, []);

//   // Demo monthly revenue data
//   const monthlyData = [
//     { month: 'Aug', revenue: 82000 },
//     { month: 'Sep', revenue: 95000 },
//     { month: 'Oct', revenue: 110000 },
//     { month: 'Nov', revenue: 98000 },
//     { month: 'Dec', revenue: 125000 },
//     { month: 'Jan', revenue: 145000 },
//   ];

//   const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

//   // Demo top products
//   const topProducts = [
//     { name: 'Organic Tomatoes', sales: 85, revenue: 38250 },
//     { name: 'Fresh Potatoes',   sales: 72, revenue: 21600 },
//     { name: 'Red Onions',       sales: 61, revenue: 21350 },
//     { name: 'Green Chilies',    sales: 45, revenue: 36000 },
//     { name: 'Fresh Carrots',    sales: 38, revenue: 15200 },
//   ];

//   const maxSales = Math.max(...topProducts.map(p => p.sales));

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         {/* Header */}
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
//           <p className="text-gray-600 mt-1">Track your farm performance</p>
//         </div>

//         {/* KPI Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {[
//             { icon: Package,     label: 'Total Products',   value: analytics.total_products,               color: 'blue' },
//             { icon: ShoppingCart,label: 'Active Orders',    value: analytics.active_orders,                color: 'green' },
//             { icon: DollarSign,  label: 'Total Revenue',    value: formatCurrency(analytics.total_revenue), color: 'purple' },
//             { icon: TrendingUp,  label: 'Orders Delivered', value: analytics.delivered_orders,             color: 'orange' },
//           ].map(card => {
//             const Icon = card.icon;
//             const colors = {
//               blue:   'bg-blue-100 text-blue-600',
//               green:  'bg-green-100 text-green-600',
//               purple: 'bg-purple-100 text-purple-600',
//               orange: 'bg-orange-100 text-orange-600',
//             };
//             return (
//               <div key={card.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-gray-600 mb-1">{card.label}</p>
//                     <p className="text-2xl font-bold text-gray-900">{card.value}</p>
//                   </div>
//                   <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors[card.color]}`}>
//                     <Icon className="w-6 h-6" />
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Revenue Chart */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Revenue</h2>
//             <div className="flex items-end space-x-3 h-40">
//               {monthlyData.map(d => (
//                 <div key={d.month} className="flex-1 flex flex-col items-center space-y-2">
//                   <span className="text-xs text-gray-500">
//                     {formatCurrency(d.revenue).replace('₹', '₹').replace(',00,', ',').replace(/(\d)(?=(\d\d)+\d$)/g, '$1,')}
//                   </span>
//                   <div
//                     className="w-full bg-primary-500 rounded-t-lg hover:bg-primary-600 transition"
//                     style={{ height: `${(d.revenue / maxRevenue) * 120}px` }}
//                   />
//                   <span className="text-xs font-medium text-gray-600">{d.month}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Top Products */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Selling Products</h2>
//             <div className="space-y-4">
//               {topProducts.map((product, i) => (
//                 <div key={product.name}>
//                   <div className="flex items-center justify-between mb-1">
//                     <span className="text-sm font-medium text-gray-700">
//                       {i + 1}. {product.name}
//                     </span>
//                     <span className="text-sm text-gray-500">{product.sales} sales</span>
//                   </div>
//                   <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-primary-500 rounded-full transition-all duration-500"
//                       style={{ width: `${(product.sales / maxSales) * 100}%` }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Order Status Breakdown */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Status Breakdown</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {[
//               { label: 'Total Orders',    value: analytics.total_orders,    color: 'bg-gray-100 text-gray-700' },
//               { label: 'Active Orders',   value: analytics.active_orders,   color: 'bg-blue-100 text-blue-700' },
//               { label: 'Delivered',       value: analytics.delivered_orders, color: 'bg-green-100 text-green-700' },
//               { label: 'Completion Rate', value: `${analytics.total_orders > 0 ? Math.round((analytics.delivered_orders / analytics.total_orders) * 100) : 0}%`, color: 'bg-purple-100 text-purple-700' },
//             ].map(item => (
//               <div key={item.label} className={`rounded-lg p-4 text-center ${item.color}`}>
//                 <p className="text-3xl font-bold">{item.value}</p>
//                 <p className="text-sm mt-1">{item.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default FarmerAnalytics;

/**
 * FarmerAnalytics.jsx
 *
 * FIX: `loading` state is now used in the JSX — a loading spinner/overlay
 *      is shown while the analytics API call is in flight.
 *      Previously `setLoading` was called but `loading` was never read in
 *      the render output, causing the "declared but value never read" warning.
 */

import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { analyticsService } from '../../services/authService';
import { formatCurrency } from '../../utils/helpers';
import { TrendingUp, Package, ShoppingCart, DollarSign, Loader2 } from 'lucide-react';

const FarmerAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    total_products: 24,
    active_orders: 12,
    total_revenue: 145000,
    delivered_orders: 38,
    total_orders: 52,
  });
  // FIX: loading is now consumed in JSX (spinner overlay)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getFarmerAnalytics()
      .then(res => {
        setAnalytics(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Demo monthly revenue data
  const monthlyData = [
    { month: 'Aug', revenue: 82000 },
    { month: 'Sep', revenue: 95000 },
    { month: 'Oct', revenue: 110000 },
    { month: 'Nov', revenue: 98000 },
    { month: 'Dec', revenue: 125000 },
    { month: 'Jan', revenue: 145000 },
  ];
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  // Demo top products
  const topProducts = [
    { name: 'Organic Tomatoes', sales: 85, revenue: 38250 },
    { name: 'Fresh Potatoes',   sales: 72, revenue: 21600 },
    { name: 'Red Onions',       sales: 61, revenue: 21350 },
    { name: 'Green Chilies',    sales: 45, revenue: 36000 },
    { name: 'Fresh Carrots',    sales: 38, revenue: 15200 },
  ];
  const maxSales = Math.max(...topProducts.map(p => p.sales));

  const kpiCards = [
    { icon: Package,      label: 'Total Products',   value: analytics.total_products,                color: 'blue' },
    { icon: ShoppingCart, label: 'Active Orders',    value: analytics.active_orders,                 color: 'green' },
    { icon: DollarSign,   label: 'Total Revenue',    value: formatCurrency(analytics.total_revenue), color: 'purple' },
    { icon: TrendingUp,   label: 'Orders Delivered', value: analytics.delivered_orders,              color: 'orange' },
  ];

  const colorMap = {
    blue:   'bg-blue-100 text-blue-600',
    green:  'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Track your farm performance</p>
        </div>

        {/* Loading overlay — FIX: loading state is now consumed here */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kpiCards.map(card => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{card.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[card.color]}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Revenue Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Revenue</h2>
                <div className="flex items-end space-x-3 h-40">
                  {monthlyData.map(d => (
                    <div key={d.month} className="flex-1 flex flex-col items-center space-y-2">
                      <span className="text-xs text-gray-500">
                        {formatCurrency(d.revenue)}
                      </span>
                      <div
                        className="w-full bg-primary-500 rounded-t-lg hover:bg-primary-600 transition"
                        style={{ height: `${(d.revenue / maxRevenue) * 120}px` }}
                      />
                      <span className="text-xs font-medium text-gray-600">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Products */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Selling Products</h2>
                <div className="space-y-4">
                  {topProducts.map((product, i) => (
                    <div key={product.name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">
                          {i + 1}. {product.name}
                        </span>
                        <span className="text-sm text-gray-500">{product.sales} sales</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500 rounded-full transition-all duration-500"
                          style={{ width: `${(product.sales / maxSales) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Status Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Status Breakdown</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Orders',    value: analytics.total_orders,     color: 'bg-gray-100 text-gray-700' },
                  { label: 'Active Orders',   value: analytics.active_orders,    color: 'bg-blue-100 text-blue-700' },
                  { label: 'Delivered',       value: analytics.delivered_orders, color: 'bg-green-100 text-green-700' },
                  {
                    label: 'Completion Rate',
                    value: `${analytics.total_orders > 0
                      ? Math.round((analytics.delivered_orders / analytics.total_orders) * 100)
                      : 0}%`,
                    color: 'bg-purple-100 text-purple-700',
                  },
                ].map(item => (
                  <div key={item.label} className={`rounded-lg p-4 text-center ${item.color}`}>
                    <p className="text-3xl font-bold">{item.value}</p>
                    <p className="text-sm mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FarmerAnalytics;

