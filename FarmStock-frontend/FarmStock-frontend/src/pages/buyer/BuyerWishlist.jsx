import DashboardLayout from '../../components/layout/DashboardLayout';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useTranslation } from 'react-i18next';

const BACKEND_URL = 'http://localhost:8000';

const BuyerWishlist = () => {
  const { wishlist, removeFromWishlist, loading } = useWishlist();
  const { addToCart } = useCart();
  const { t } = useTranslation();

  const handleAddToCart = async (item) => {
    await addToCart(item.product.id);
    await removeFromWishlist(item.product.id);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="text-gray-500 mt-3">{t('common.loading')}</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('wishlist.title')}</h1>
            <p className="text-gray-600 mt-1">
              {wishlist.length} {t('wishlist.savedItems')}
            </p>
          </div>
          <Heart className="w-6 h-6 text-red-500 fill-red-500" />
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('wishlist.emptyWishlist')}</h3>
            <p className="text-gray-500">{t('wishlist.emptyWishlistDesc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map(item => (
              <div
                key={item.wishlist_id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">
                    {item.product.image_url ? (
                      <img
                        src={`${BACKEND_URL}${item.product.image_url}`}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '📦';
                        }}
                      />
                    ) : '📦'}
                  </div>
                  <button
                    onClick={() => removeFromWishlist(item.product.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                <p className="text-sm text-gray-500 mb-1">
                  {item.product.category} · {item.product.farmer_name}
                </p>
                <p className="text-xl font-bold text-primary-600 mb-4">
                  {formatCurrency(item.product.price)}
                  <span className="text-sm text-gray-500">/{item.product.unit}</span>
                </p>

                <button
                  onClick={() => handleAddToCart(item)}
                  className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition text-sm font-medium"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{t('products.addToCart')}</span>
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
