import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ProductFilters from '../../components/products/ProductFilters';
import ProductCard from '../../components/products/ProductCard';
import ProductDetails from '../../components/products/ProductDetails';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';
import api from '../../services/api';

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceSort, setPriceSort] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();
  const { addToCart } = useCart();

  const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices', 'Dairy'];

  // Fetch products from backend on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/marketplace');
      setAllProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Filter products based on search, category, and price sort
  const getFilteredProducts = () => {
    let filtered = allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (priceSort === 'low-high') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high-low') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  // Add to cart via CartContext
  const handleAddToCart = async (product) => {
    await addToCart(product.id);
    if (selectedProduct) {
      setSelectedProduct(null);
    }
  };

  // Handle view product details
  const handleViewProduct = (product) => {
    setSelectedProduct(product);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('marketplace.title')}</h1>
          <p className="text-gray-600 mt-1">{t('marketplace.subtitle')}</p>
        </div>

        {/* Filters */}
        <ProductFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          showPriceSort={true}
          priceSort={priceSort}
          onPriceSortChange={setPriceSort}
        />

        {/* Loading state */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="text-gray-500 mt-3">{t('common.loading')}</p>
          </div>
        )}

        {/* Products Count */}
        {!loading && filteredProducts.length > 0 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              {t('marketplace.showing')} <span className="font-semibold text-gray-900">{filteredProducts.length}</span> {t('marketplace.productsText')}
            </p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="buyer"
                onAddToCart={handleAddToCart}
                onView={handleViewProduct}
              />
            ))}
          </div>
        ) : !loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('marketplace.noProductsFound')}</h3>
            <p className="text-gray-600 mb-4">{t('marketplace.tryAdjustingFilters')}</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setPriceSort('');
              }}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              {t('marketplace.clearAllFilters')}
            </button>
          </div>
        ) : null}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </DashboardLayout>
  );
};

export default Marketplace;
