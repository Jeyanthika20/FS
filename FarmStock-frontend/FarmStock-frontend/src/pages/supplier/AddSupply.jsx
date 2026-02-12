import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { ArrowLeft, Upload } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AddSupply = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', category: '', price: '', stock: '', unit: 'piece', description: '' });
  const [loading, setLoading] = useState(false);

  const categories = ['Fertilizers', 'Pesticides', 'Irrigation', 'Machinery', 'Seeds', 'Equipment', 'Others'];
  const units = ['piece', 'kg', 'g', 'L', 'mL', 'bag', 'set', 'box', 'ton'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Supply added successfully!');
      navigate('/supplier/supplies');
      setLoading(false);
    }, 1000);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <DashboardLayout>
      <div className="max-w-3xl">
        <Link to="/supplier/supplies" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-5 h-5" /><span>Back to Supplies</span>
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Add New Supply</h1>
          <p className="text-gray-600 mt-1">List your agricultural supply for farmers</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600">Click to upload product image</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Supply Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="e.g., NPK Fertilizer" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                <option value="">Select category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price (₹) *</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="850.00" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Stock *</label>
                <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="100" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Unit *</label>
                <select name="unit" value={formData.unit} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                  {units.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                placeholder="Describe your supply product..." />
            </div>

            <div className="flex space-x-4">
              <button type="submit" disabled={loading}
                className="flex-1 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50">
                {loading ? 'Adding...' : 'Add Supply'}
              </button>
              <Link to="/supplier/supplies"
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition text-center">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddSupply;
