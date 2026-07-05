/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import CustomerWorkspace from './components/CustomerWorkspace';
import AdminWorkspace from './components/AdminWorkspace';
import AdminSidebar from './components/AdminSidebar';
import { useSuperMarketStore } from './store';
import { Home, Grid, ShoppingCart, Clock, User } from 'lucide-react';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Search query state for customer search
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { currentUser, cart } = useSuperMarketStore();

  // Determine active states based on current browser path
  const isAdminMode = location.pathname.startsWith('/admin');

  // Map pathnames to CustomerWorkspace screens
  let currentScreen = 'home';
  if (location.pathname === '/login') currentScreen = 'login';
  else if (location.pathname === '/signup') currentScreen = 'signup';
  else if (location.pathname === '/categories') currentScreen = 'categories';
  else if (location.pathname === '/products') currentScreen = 'products';
  else if (location.pathname.startsWith('/products/')) currentScreen = 'products';
  else if (location.pathname === '/cart') currentScreen = 'cart';
  else if (location.pathname === '/checkout') currentScreen = 'checkout';
  else if (location.pathname === '/orders') currentScreen = 'orders';
  else if (location.pathname.startsWith('/orders/')) currentScreen = 'orders';
  else if (location.pathname === '/profile') currentScreen = 'profile';
  else if (location.pathname === '/wishlist') currentScreen = 'wishlist';
  else if (location.pathname === '/notifications') currentScreen = 'notifications';

  // Map pathnames to AdminWorkspace tabs
  let currentAdminTab = 'dashboard';
  if (location.pathname === '/admin/products' || location.pathname === '/admin/products/new') currentAdminTab = 'products';
  else if (location.pathname === '/admin/categories') currentAdminTab = 'categories';
  else if (location.pathname === '/admin/orders') currentAdminTab = 'orders';
  else if (location.pathname === '/admin/banners') currentAdminTab = 'banners';
  else if (location.pathname === '/admin/delivery-areas') currentAdminTab = 'delivery';

  // Extract ID from path parameter if present
  let activeProductId: string | null = null;
  if (location.pathname.startsWith('/products/')) {
    activeProductId = location.pathname.split('/products/')[1] || null;
  }

  let activeOrderId: string | null = null;
  if (location.pathname.startsWith('/orders/')) {
    activeOrderId = location.pathname.split('/orders/')[1] || null;
  }

  // Handle manual navigation callback from legacy components
  const handleNavigate = (screen: string) => {
    if (screen === 'home') navigate('/');
    else navigate(`/${screen}`);
  };

  const handleToggleAdminMode = () => {
    if (!isAdminMode) {
      // Check admin status or login default admin for testing convenience
      const store = useSuperMarketStore.getState();
      const authUser = store.currentUser;
      if (!authUser || !authUser.isAdmin) {
        const adminUser = store.userProfiles.find(u => u.isAdmin);
        if (adminUser) {
          store.setCurrentUser(adminUser);
        }
      }
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  // Safe Cart items count
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Auto scroll to top on path change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans relative pb-16 md:pb-0" id="supermarket-app-root">
      {/* Navigation Header */}
      <Header
        onNavigate={handleNavigate}
        currentScreen={currentScreen}
        isAdminMode={isAdminMode}
        onToggleAdminMode={handleToggleAdminMode}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      {/* Main Content Workspace wrapper */}
      <main className="flex-grow flex flex-col">
        {!isAdminMode ? (
          /* CUSTOMER ROUTED VIEW */
          <CustomerWorkspace
            currentScreen={currentScreen}
            onNavigate={handleNavigate}
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
            activeProductId={activeProductId}
            setActiveProductId={(pid) => {
              if (pid) navigate(`/products/${pid}`);
              else navigate('/products');
            }}
            activeOrderId={activeOrderId}
          />
        ) : (
          /* ADMINISTRATOR ROUTED VIEW */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full flex flex-col md:flex-row gap-8">
            {/* Admin Side Navigation panel */}
            <AdminSidebar
              currentTab={currentAdminTab}
              onChangeTab={(tab) => {
                if (tab === 'dashboard') navigate('/admin');
                else if (tab === 'delivery') navigate('/admin/delivery-areas');
                else navigate(`/admin/${tab}`);
              }}
              onExitAdmin={() => navigate('/')}
            />

            {/* Active Admin Workspace Sub-screen */}
            <div className="flex-grow">
              <AdminWorkspace currentTab={currentAdminTab} />
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Menu (Touch targets meet 44px standard) */}
      {!isAdminMode && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 py-2.5 px-4 flex justify-around items-center z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
          <button 
            onClick={() => navigate('/')} 
            className={`flex flex-col items-center gap-1 cursor-pointer min-w-11 min-h-11 justify-center transition-colors ${
              location.pathname === '/' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-black">Home</span>
          </button>
          
          <button 
            onClick={() => navigate('/categories')} 
            className={`flex flex-col items-center gap-1 cursor-pointer min-w-11 min-h-11 justify-center transition-colors ${
              location.pathname === '/categories' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Grid className="w-5 h-5" />
            <span className="text-[10px] font-black">Categories</span>
          </button>

          <button 
            onClick={() => navigate('/cart')} 
            className={`relative flex flex-col items-center gap-1 cursor-pointer min-w-11 min-h-11 justify-center transition-colors ${
              location.pathname === '/cart' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-2 bg-amber-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
            <span className="text-[10px] font-black">Cart</span>
          </button>

          <button 
            onClick={() => navigate('/orders')} 
            className={`flex flex-col items-center gap-1 cursor-pointer min-w-11 min-h-11 justify-center transition-colors ${
              location.pathname.startsWith('/orders') ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span className="text-[10px] font-black">Orders</span>
          </button>

          <button 
            onClick={() => navigate('/profile')} 
            className={`flex flex-col items-center gap-1 cursor-pointer min-w-11 min-h-11 justify-center transition-colors ${
              location.pathname === '/profile' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-black">Profile</span>
          </button>
        </div>
      )}

      {/* Modern, clean Pakistani footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800 text-xs text-center mt-auto" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center font-bold text-base">N</div>
              <span className="font-sans font-bold text-white text-base">Noman Super Market</span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              Pakistan’s premium modern digital grocery and monthly ration delivery application. Sourcing farm-fresh vegetables and hygiene-grade kitchen staples.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-bold text-slate-100 text-sm">Our Areas of Service</h4>
            <div className="grid grid-cols-2 gap-2 text-slate-500 font-semibold">
              <span>📍 Karachi (Clifton, DHA, Gulshan)</span>
              <span>📍 Lahore (Gulberg, DHA, Cantt)</span>
              <span>📍 Islamabad (F-6, I-8, Bahria Town)</span>
              <span>📍 Rawalpindi & Cantonment Zones</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-100 text-sm">Payment Methods Available</h4>
            <div className="flex gap-3 pt-1">
              <span className="bg-slate-800 border border-slate-700 px-2.5 py-1 rounded font-bold text-[10px] uppercase text-emerald-400 font-mono">Cash on Delivery</span>
              <span className="bg-slate-800 border border-slate-700 px-2.5 py-1 rounded font-bold text-[10px] uppercase text-green-400 font-mono">Easypaisa</span>
              <span className="bg-slate-800 border border-slate-700 px-2.5 py-1 rounded font-bold text-[10px] uppercase text-red-400 font-mono">JazzCash</span>
            </div>
            <p className="text-slate-500 leading-relaxed mt-2 text-[10px]">
              * All mobile wallet payments use our safe manual Transaction Reference Verification MVP system.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-600">
          <span>© 2026 Noman Super Market Limited. All rights reserved.</span>
          <span className="font-semibold text-slate-500">Built using React • Zustand • Tailwind • React Router v7 Ready</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
