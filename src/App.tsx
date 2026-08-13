import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { CategoryGrid } from './components/home/CategoryGrid';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { DailyDeals } from './components/home/DailyDeals';
import { FreshToday } from './components/home/FreshToday';
import { Testimonials } from './components/home/Testimonials';
import { ShopPage } from './components/shop/ShopPage';
import { CartDrawer } from './components/cart/CartDrawer';
import { QuickViewModal } from './components/shop/QuickViewModal';
import { SearchModal } from './components/search/SearchModal';
import { CheckoutStepper } from './components/checkout/CheckoutStepper';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Toast } from './components/ui/Toast';

const AppContent: React.FC = () => {
  const { currentView } = useStore();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface-50 text-slate-800">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Dynamic Main View */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroSection />
            <CategoryGrid />
            <FeaturedProducts />
            <DailyDeals />
            <FreshToday />
            <Testimonials />
          </>
        )}

        {currentView === 'shop' && <ShopPage />}
        {currentView === 'deals' && (
          <div className="py-6">
            <DailyDeals />
            <FeaturedProducts />
          </div>
        )}
        {currentView === 'checkout' && <CheckoutStepper />}
        {currentView === 'dashboard' && <UserDashboard />}
        {currentView === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Navigation */}
      <MobileNav />

      {/* Modals & Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <Toast />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;
