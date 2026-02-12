import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const INITIAL_WISHLIST = [
  { id: 1, name: 'Organic Tomatoes', price: 45, unit: 'kg', farmer: 'Ramesh Farm', emoji: '🍅', category: 'Vegetables' },
  { id: 2, name: 'Fresh Mangoes',    price: 120, unit: 'kg', farmer: 'Kumar Orchards', emoji: '🥭', category: 'Fruits' },
  { id: 3, name: 'Basmati Rice',     price: 85, unit: 'kg', farmer: 'Patel Farms', emoji: '🌾', category: 'Grains' },
  { id: 4, name: 'Green Cardamom',   price: 1200, unit: 'kg', farmer: 'Spice Valley', emoji: '🫚', category: 'Spices' },
];

const BuyerWishlist = () => {
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST);

  const handleRemove = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
    toast.success('Removed from wishlist');
  };

  const handleAddToCart = (item) => {
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Wishlist</h1>
            <p className="text-gray-600 mt-1">{wishlist.length} saved items</p>
          </div>
          <Heart className="w-6 h-6 text-red-500 fill-red-500" />
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500">Save items you love from the marketplace</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map(item => (
              <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{item.emoji}</div>
                  <button onClick={() => handleRemove(item.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{item.category} · {item.farmer}</p>
                <p className="text-xl font-bold text-primary-600 mb-4">
                  {formatCurrency(item.price)}<span className="text-sm text-gray-500">/{item.unit}</span>
                </p>
                <button onClick={() => handleAddToCart(item)}
                  className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition text-sm font-medium">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BuyerWishlist;
