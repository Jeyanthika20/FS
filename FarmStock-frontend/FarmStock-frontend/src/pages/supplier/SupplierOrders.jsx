import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { Truck, Clock, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const DEMO_ORDERS = [
  { id: 1, supply_name: 'NPK Fertilizer',    quantity: 10, total_price: 8500,  status: 'pending',   buyer: 'Ramesh Farm',   created_at: new Date().toISOString() },
  { id: 2, supply_name: 'Drip Irrigation Kit', quantity: 2,total_price: 5000,  status: 'confirmed', buyer: 'Kumar Farms',   created_at: new Date().toISOString() },
  { id: 3, supply_name: 'Pesticide Spray',    quantity: 5, total_price: 3250,  status: 'delivered', buyer: 'Patel Orchards', created_at: new Date().toISOString() },
];

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700',   icon: CheckCircle },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: Truck },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700',     icon: XCircle },
};

const SupplierOrders = () => {
  const [orders, setOrders] = useState(DEMO_ORDERS);

  const updateStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    toast.success(`Order marked as ${status}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Supply Orders</h1>
          <p className="text-gray-600 mt-1">Orders from farmers for your supplies</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['ID', 'Supply', 'Farmer', 'Qty', 'Amount', 'Date', 'Status', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(order => {
                const cfg = STATUS_CONFIG[order.status];
                const Icon = cfg.icon;
                return (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-4 text-sm font-medium">#{order.id}</td>
                    <td className="px-4 py-4 text-sm">{order.supply_name}</td>
                    <td className="px-4 py-4 text-sm">{order.buyer}</td>
                    <td className="px-4 py-4 text-sm">{order.quantity}</td>
                    <td className="px-4 py-4 text-sm font-semibold">{formatCurrency(order.total_price)}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{formatDate(order.created_at)}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                        <Icon className="w-3 h-3" /><span>{cfg.label}</span>
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {order.status === 'pending' && (
                        <div className="flex space-x-1">
                          <button onClick={() => updateStatus(order.id, 'confirmed')} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 transition">Confirm</button>
                          <button onClick={() => updateStatus(order.id, 'cancelled')} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200 transition">Cancel</button>
                        </div>
                      )}
                      {order.status === 'confirmed' && (
                        <button onClick={() => updateStatus(order.id, 'delivered')} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition">Deliver</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupplierOrders;
