import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { orderService } from '../../services/authService';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { ShoppingBag, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700',   icon: CheckCircle },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: Truck },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700',     icon: XCircle },
};

const BuyerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    orderService.getBuyerOrders()
      .then(res => { setOrders(res.data); setLoading(false); })
      .catch(() => {
        setOrders([
          { id: 1, product_name: 'Organic Tomatoes', quantity: 20, total_price: 900,  status: 'delivered', created_at: new Date().toISOString() },
          { id: 2, product_name: 'Fresh Potatoes',   quantity: 50, total_price: 1500, status: 'pending',   created_at: new Date().toISOString() },
          { id: 3, product_name: 'Red Onions',       quantity: 30, total_price: 1050, status: 'confirmed', created_at: new Date().toISOString() },
        ]);
        setLoading(false);
      });
  }, []);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-1">Track your purchase history</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Orders',  value: orders.length, color: 'text-gray-700' },
            { label: 'Pending',       value: orders.filter(o => o.status === 'pending').length,   color: 'text-yellow-600' },
            { label: 'Delivered',     value: orders.filter(o => o.status === 'delivered').length, color: 'text-green-600' },
            { label: 'Total Spent',   value: formatCurrency(orders.reduce((s, o) => s + o.total_price, 0)), color: 'text-purple-600' },
          ].map(c => (
            <div key={c.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
              <p className="text-sm text-gray-500 mt-1">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex space-x-2 bg-white border border-gray-200 rounded-xl p-2 w-fit">
          {['all', 'pending', 'confirmed', 'delivered', 'cancelled'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                filter === f ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}>
              {f}
            </button>
          ))}
        </div>

        {/* Orders */}
        <div className="space-y-3">
          {loading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No orders found</p>
            </div>
          ) : filtered.map(order => {
            const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            const Icon = cfg.icon;
            return (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between hover:shadow-sm transition">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-2xl">🌽</div>
                  <div>
                    <p className="font-semibold text-gray-900">{order.product_name}</p>
                    <p className="text-sm text-gray-500">Qty: {order.quantity} kg • {formatDate(order.created_at)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <p className="font-bold text-gray-900">{formatCurrency(order.total_price)}</p>
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                    <Icon className="w-3 h-3" /><span>{cfg.label}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerOrders;
