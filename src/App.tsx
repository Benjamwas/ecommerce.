import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider } from './contexts/StoreContext';
import { AuthProvider } from './lib/auth';
import { AdminGuard } from './components/admin/AdminGuard';
import { AmbientBackground } from './components/ui/Ambient';
import { Cursor } from './components/ui/Cursor';
import { Toaster } from './components/ui/Feedback';
import { StoreLayout } from './components/layout/StoreLayout';
import { BootSplash } from './components/layout/BootSplash';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { CategoriesPage } from './pages/CategoriesPage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { DealsPage } from './pages/DealsPage';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { ProductDetails } from './pages/ProductDetails';
import { CartPage } from './pages/CartPage';
import { Checkout } from './pages/Checkout';
import { OrderTracking } from './pages/OrderTracking';
import { NotFound } from './pages/NotFound';
import { AccountLayout } from './pages/account/AccountLayout';
import { AccountProfile } from './pages/account/AccountProfile';
import { AccountOrders } from './pages/account/AccountOrders';
import { AccountWishlist } from './pages/account/AccountWishlist';
import { AccountAddresses } from './pages/account/AccountAddresses';
import { AccountPayments } from './pages/account/AccountPayments';
import { AccountNotifications } from './pages/account/AccountNotifications';
import { AccountReturns } from './pages/account/AccountReturns';
import { AccountSupport } from './pages/account/AccountSupport';
import { AccountDownloads } from './pages/account/AccountDownloads';
import { AccountSettings } from './pages/account/AccountSettings';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminProductEditor } from './pages/admin/AdminProductEditor';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminInventory } from './pages/admin/AdminInventory';
import { AdminDiscounts } from './pages/admin/AdminDiscounts';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import { AdminReviews } from './pages/admin/AdminReviews';
import { AdminMedia } from './pages/admin/AdminMedia';
import { AdminContent } from './pages/admin/AdminContent';
import { AdminNotifications } from './pages/admin/AdminNotifications';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminSettings } from './pages/admin/AdminSettings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        
        <Routes location={location}>
          <Route element={<StoreLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track" element={<OrderTracking />} />
            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<AccountProfile />} />
              <Route path="orders" element={<AccountOrders />} />
              <Route path="wishlist" element={<AccountWishlist />} />
              <Route path="addresses" element={<AccountAddresses />} />
              <Route path="payments" element={<AccountPayments />} />
              <Route path="notifications" element={<AccountNotifications />} />
              <Route path="returns" element={<AccountReturns />} />
              <Route path="support" element={<AccountSupport />} />
              <Route path="downloads" element={<AccountDownloads />} />
              <Route path="settings" element={<AccountSettings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/new" element={<AdminProductEditor />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="discounts" element={<AdminDiscounts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>);
}

export function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <StoreProvider>
      <AuthProvider>
        <BrowserRouter>
          <AmbientBackground />
          <Cursor />
          <BootSplash show={booting} />
          <ScrollToTop />
          <AnimatedRoutes />
          <Toaster />
        </BrowserRouter>
      </AuthProvider>
    </StoreProvider>);
}
