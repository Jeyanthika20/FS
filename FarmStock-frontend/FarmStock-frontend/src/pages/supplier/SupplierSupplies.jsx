import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Package, Plus, Edit, Trash2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';

const DEMO_SUPPLIES = [
  { id: 1, name: 'Drip Irrigation Kit', category: 'Irrigation', price: 2500, stock: 40, unit: 'set',   status: 'Active', emoji: '💧' },
  { id: 2, name: 'NPK Fertilizer',      category: 'Fertilizers', price: 850,  stock: 120, unit: 'bag',  status: 'Active', emoji: '🌿' },
  { id: 3, name: 'Tractor Attachment',  category: 'Machinery',   price: 18000, stock: 8, unit: 'piece', status: 'Active', emoji: '🚜' },
  { id: 4, name: 'Pesticide Spray',     category: 'Pesticides',  price: 650,  stock: 200, unit: 'L',   status: 'Low Stock', emoji: '🧴' },
  { id: 5, name: 'Seedling Trays',      category: 'Equipment',   price: 120,  stock: 500, unit: 'tray', status: 'Active', emoji: '🌱' },
  { id: 6, name: 'Soil pH Tester',      category: 'Equipment',   price: 450,  stock: 0,  unit: 'piece', status: 'Out of Stock', emoji: '🔬' },
];

const SupplierSupplies = () => {
  const [supplies, setSupplies] = useState(DEMO_SUPPLIES);
  const [search, setSearch] = useState('');

  const filtered = supplies.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = (id) => setSupplies(prev => prev.filter(s => s.id !== id));

  const statusColor = (status) => {
    if (status === 'Active')       return 'bg-green-100 text-green-700';
    if (status === 'Low Stock')    return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Supplies</h1>
            <p className="text-gray-600 mt-1">Manage your agricultural supply inventory</p>
          </div>
          <Link to="/supplier/add-supply"
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-5 py-2.5 rounded-lg hover:bg-primary-700 transition">
            <Plus className="w-4 h-4" /><span>Add Supply</span>
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input type="text" placeholder="Search supplies..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(item => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-3">
                <div className="text-4xl">{item.emoji}</div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(item.status)}`}>{item.status}</span>
              </div>
              <h3 className="font-semibold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{item.category}</p>
              <div className="flex items-center justify-between mb-4">
                <p className="text-xl font-bold text-primary-600">{formatCurrency(item.price)}<span className="text-xs text-gray-500">/{item.unit}</span></p>
                <p className="text-sm text-gray-500">Stock: {item.stock}</p>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 flex items-center justify-center space-x-1 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition text-sm">
                  <Edit className="w-3 h-3" /><span>Edit</span>
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500">No supplies found</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SupplierSupplies;
