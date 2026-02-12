import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { orderService } from '../../services/authService';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { ShoppingCart, Clock, CheckCircle, Truck, XCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700',   icon: CheckCircle },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: Truck },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700',     icon: XCircle },
};

const FarmerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getFarmerOrders();
      setOrders(res.data);
    } catch {
      // Show demo data if API not ready
      setOrders([
        { id: 1, product_name: 'Organic Tomatoes', quantity: 20, total_price: 900,  status: 'pending',   buyer_name: 'Ravi Kumar',  created_at: new Date().toISOString() },
        { id: 2, product_name: 'Fresh Potatoes',   quantity: 50, total_price: 1500, status: 'confirmed', buyer_name: 'Meena Devi', created_at: new Date().toISOString() },
        { id: 3, product_name: 'Green Chilies',    quantity: 10, total_price: 800,  status: 'delivered', buyer_name: 'Suresh Raj', created_at: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      toast.success(`Order marked as ${newStatus}`);
      setOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
      );
    } catch {
      toast.error('Failed to update order status');
    }
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const summary = {
    total:    orders.length,
    pending:  orders.filter(o => o.status === 'pending').length,
    confirmed:orders.filter(o => o.status === 'confirmed').length,
    delivered:orders.filter(o => o.status === 'delivered').length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
            <p className="text-gray-600 mt-1">Manage orders from buyers</p>
          </div>
          <button onClick={fetchOrders} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Orders', value: summary.total,     color: 'bg-gray-100 text-gray-600' },
            { label: 'Pending',      value: summary.pending,   color: 'bg-yellow-100 text-yellow-600' },
            { label: 'Confirmed',    value: summary.confirmed, color: 'bg-blue-100 text-blue-600' },
            { label: 'Delivered',    value: summary.delivered, color: 'bg-green-100 text-green-600' },
          ].map(card => (
            <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className={`text-2xl font-bold mt-1 ${card.color.split(' ')[1]}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 bg-white border border-gray-200 rounded-xl p-2 w-fit">
          {['all', 'pending', 'confirmed', 'delivered', 'cancelled'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                filter === f ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-gray-400">Loading orders...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center">
              <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No orders found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Order ID', 'Product', 'Buyer', 'Quantity', 'Amount', 'Date', 'Status', 'Action'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(order => {
                  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                  const Icon = cfg.icon;
                  return (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-4 text-sm font-medium text-gray-900">#{order.id}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{order.product_name}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{order.buyer_name || '—'}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{order.quantity} kg</td>
                      <td className="px-4 py-4 text-sm font-semibold text-gray-900">{formatCurrency(order.total_price)}</td>
                      <td className="px-4 py-4 text-sm text-gray-500">{formatDate(order.created_at)}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                          <Icon className="w-3 h-3" />
                          <span>{cfg.label}</span>
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {order.status === 'pending' && (
                          <div className="flex space-x-2">
                            <button onClick={() => handleStatusUpdate(order.id, 'confirmed')} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 transition">Confirm</button>
                            <button onClick={() => handleStatusUpdate(order.id, 'cancelled')} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200 transition">Cancel</button>
                          </div>
                        )}
                        {order.status === 'confirmed' && (
                          <button onClick={() => handleStatusUpdate(order.id, 'delivered')} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition">Mark Delivered</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerOrders;
