import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistProvider';
import { CartProvider } from './context/CartProvider';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Toaster } from 'react-hot-toast';

// Pages - Auth
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Pages - Common
import Profile from './pages/common/Profile';
import Settings from './pages/common/Settings';

// Pages - Farmer
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import AddProduct from './pages/farmer/AddProduct';
import MyProducts from './pages/farmer/MyProducts';
import PredictPrice from './pages/farmer/PredictPrice';
import FarmerOrders from './pages/farmer/FarmerOrders';
import FarmerAnalytics from './pages/farmer/FarmerAnalytics';
import FarmerMessages from './pages/farmer/FarmerMessages';

// Pages - Buyer
import BuyerDashboard from './pages/buyer/BuyerDashboard';
import Marketplace from './pages/buyer/Marketplace';
import BuyerOrders from './pages/buyer/BuyerOrders';
import BuyerWishlist from './pages/buyer/BuyerWishlist';
import BuyerCart from './pages/buyer/BuyerCart';
import BuyerMessages from './pages/buyer/BuyerMessages';

// Pages - Supplier
import SupplierDashboard from './pages/supplier/SupplierDashboard';
import SupplierSupplies from './pages/supplier/SupplierSupplies';
import AddSupply from './pages/supplier/AddSupply';
import SupplierOrders from './pages/supplier/SupplierOrders';
import SupplierAnalytics from './pages/supplier/SupplierAnalytics';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <Toaster position="top-right" />
            <Routes>
              {/* Public */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* ═══ COMMON ROUTES (All Roles) ═══ */}
              <Route path="/profile" element={
                <ProtectedRoute allowedRoles={['farmer', 'buyer', 'supplier']}>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute allowedRoles={['farmer', 'buyer', 'supplier']}>
                  <Settings />
                </ProtectedRoute>
              } />

              {/* ═══ FARMER ROUTES ═══ */}
              <Route path="/farmer/dashboard" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/farmer/add-product" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <AddProduct />
                </ProtectedRoute>
              } />
              <Route path="/farmer/products" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <MyProducts />
                </ProtectedRoute>
              } />
              <Route path="/farmer/predict-price" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <PredictPrice />
                </ProtectedRoute>
              } />
              <Route path="/farmer/orders" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerOrders />
                </ProtectedRoute>
              } />
              <Route path="/farmer/analytics" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerAnalytics />
                </ProtectedRoute>
              } />
              <Route path="/farmer/messages" element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerMessages />
                </ProtectedRoute>
              } />

              {/* ═══ BUYER ROUTES ═══ */}
              <Route path="/buyer/dashboard" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/buyer/marketplace" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <Marketplace />
                </ProtectedRoute>
              } />
              <Route path="/buyer/orders" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerOrders />
                </ProtectedRoute>
              } />
              <Route path="/buyer/wishlist" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerWishlist />
                </ProtectedRoute>
              } />
              <Route path="/buyer/cart" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerCart />
                </ProtectedRoute>
              } />
              <Route path="/buyer/messages" element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerMessages />
                </ProtectedRoute>
              } />

              {/* ═══ SUPPLIER ROUTES ═══ */}
              <Route path="/supplier/dashboard" element={
                <ProtectedRoute allowedRoles={['supplier']}>
                  <SupplierDashboard />
                </ProtectedRoute>
              } />
              <Route path="/supplier/supplies" element={
                <ProtectedRoute allowedRoles={['supplier']}>
                  <SupplierSupplies />
                </ProtectedRoute>
              } />
              <Route path="/supplier/add-supply" element={
                <ProtectedRoute allowedRoles={['supplier']}>
                  <AddSupply />
                </ProtectedRoute>
              } />
              <Route path="/supplier/orders" element={
                <ProtectedRoute allowedRoles={['supplier']}>
                  <SupplierOrders />
                </ProtectedRoute>
              } />
              <Route path="/supplier/analytics" element={
                <ProtectedRoute allowedRoles={['supplier']}>
                  <SupplierAnalytics />
                </ProtectedRoute>
              } />

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
