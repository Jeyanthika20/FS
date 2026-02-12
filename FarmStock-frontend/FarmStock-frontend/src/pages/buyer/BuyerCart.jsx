import DashboardLayout from '../../components/layout/DashboardLayout';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const BuyerCart = () => {
  const { cart, updateQuantity, removeFromCart, placeOrder, loading } = useCart();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handlePlaceOrder = async () => {
    const success = await placeOrder();
    if (success) {
      navigate('/buyer/orders');
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('cart.title')}</h1>
          <p className="text-gray-600 mt-1">
            {cart.total_items} {cart.total_items === 1 ? t('cart.item') : t('cart.items')} {t('cart.subtitle')}
          </p>
        </div>

        {cart.items.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('cart.emptyCart')}</h3>
            <p className="text-gray-500 mb-6">{t('cart.emptyCartDesc')}</p>
            <button
              onClick={() => navigate('/buyer/marketplace')}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              {t('cart.goToMarketplace')}
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map(item => (
                <div key={item.cart_id} className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start space-x-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      {item.product.image_url ? (
                        <img 
                          src={`http://localhost:8000${item.product.image_url}`} 
                          alt={item.product.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-4xl">
                          📦
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{item.product.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.product.category} · {item.product.farmer_name}
                      </p>
                      <p className="text-primary-600 font-semibold mt-2">
                        {formatCurrency(item.product.price)} {t('cart.perUnit')}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end space-y-3">
                      <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}
                          className="p-2 hover:bg-white rounded transition"
                        >
                          <Minus className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="px-4 font-semibold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}
                          className="p-2 hover:bg-white rounded transition"
                        >
                          <Plus className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                      
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(item.item_total)}
                      </p>

                      <button
                        onClick={() => removeFromCart(item.cart_id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{t('cart.orderSummary')}</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>{t('cart.subtotal')}</span>
                    <span>{formatCurrency(cart.total_price)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>{t('cart.tax')}</span>
                    <span>{formatCurrency(0)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
                    <span>{t('cart.grandTotal')}</span>
                    <span>{formatCurrency(cart.total_price)}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition font-semibold flex items-center justify-center space-x-2"
                >
                  <span>{t('cart.placeOrder')}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => navigate('/buyer/marketplace')}
                  className="w-full mt-3 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition font-semibold"
                >
                  {t('cart.continueShopping')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BuyerCart;
