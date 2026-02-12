import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { formatCurrency } from '../../utils/helpers';
import { Package, Truck, DollarSign, Users, TrendingUp } from 'lucide-react';

const SupplierAnalytics = () => {
  const [stats] = useState({
    total_supplies: 18,
    active_deliveries: 8,
    total_revenue: 125000,
    total_customers: 45,
    monthly_growth: 9.3,
  });

  const monthlyData = [
    { month: 'Aug', revenue: 72000 },
    { month: 'Sep', revenue: 85000 },
    { month: 'Oct', revenue: 93000 },
    { month: 'Nov', revenue: 88000 },
    { month: 'Dec', revenue: 115000 },
    { month: 'Jan', revenue: 125000 },
  ];
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  const topSupplies = [
    { name: 'NPK Fertilizer',       orders: 42 },
    { name: 'Drip Irrigation Kit',  orders: 28 },
    { name: 'Pesticide Spray',      orders: 35 },
    { name: 'Seedling Trays',       orders: 20 },
    { name: 'Soil pH Tester',       orders: 15 },
  ];
  const maxOrders = Math.max(...topSupplies.map(s => s.orders));

  const kpis = [
    { icon: Package,  label: 'Total Supplies',    value: stats.total_supplies,               color: 'blue' },
    { icon: Truck,    label: 'Active Deliveries', value: stats.active_deliveries,             color: 'orange' },
    { icon: DollarSign,label:'Total Revenue',     value: formatCurrency(stats.total_revenue), color: 'purple' },
    { icon: Users,    label: 'Total Customers',   value: stats.total_customers,               color: 'green' },
  ];
  const colorMap = { blue:'bg-blue-100 text-blue-600', orange:'bg-orange-100 text-orange-600', purple:'bg-purple-100 text-purple-600', green:'bg-green-100 text-green-600' };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Track your supply business performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{k.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{k.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[k.color]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Revenue</h2>
            <div className="flex items-end space-x-3 h-40">
              {monthlyData.map(d => (
                <div key={d.month} className="flex-1 flex flex-col items-center space-y-2">
                  <div className="w-full bg-orange-400 rounded-t-lg hover:bg-orange-500 transition"
                    style={{ height: `${(d.revenue / maxRevenue) * 120}px` }} />
                  <span className="text-xs font-medium text-gray-600">{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Supplies by Orders</h2>
            <div className="space-y-4">
              {topSupplies.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{i+1}. {s.name}</span>
                    <span className="text-sm text-gray-500">{s.orders} orders</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-400 rounded-full" style={{ width: `${(s.orders / maxOrders) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900">Monthly Growth</h2>
          </div>
          <p className="text-4xl font-bold text-green-600">+{stats.monthly_growth}%</p>
          <p className="text-sm text-gray-500 mt-1">Compared to last month</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupplierAnalytics;
