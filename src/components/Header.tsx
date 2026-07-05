/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Heart, Bell, User, MapPin, Sliders, LogOut, Check } from 'lucide-react';
import { useSuperMarketStore } from '../store';

interface HeaderProps {
  onNavigate: (screen: string) => void;
  currentScreen: string;
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function Header({
  onNavigate,
  currentScreen,
  isAdminMode,
  onToggleAdminMode,
  onSearch,
  searchQuery
}: HeaderProps) {
  const { currentUser, cart, wishlist, notifications, deliveryAreas, setCurrentUser } = useSuperMarketStore();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifs = notifications.filter(n => !n.isRead && (n.userId === 'all' || (currentUser && n.userId === currentUser.id)));
  
  // Find current area
  const userArea = deliveryAreas.find(da => da.id === currentUser?.areaId);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shrink-0 shadow-xs" id="main-header">
      {/* Top Bar for announcement / quick links */}
      <div className="bg-emerald-800 text-white text-[11px] py-1.5 px-4 sm:px-6 flex justify-between items-center font-sans tracking-wide">
        <div>
          Pakistan’s Premium Online Supermarket | <span className="font-semibold text-emerald-300">Express 30-Min Delivery</span>
        </div>
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-2">
              <span className="text-emerald-200">Logged in as:</span>
              <span className="font-semibold text-white">{currentUser.name} {currentUser.isAdmin && '(Admin)'}</span>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className="hover:underline font-semibold cursor-pointer"
            >
              Sign In / Sign Up
            </button>
          )}

          {/* Admin Toggle button if user is admin, or as a Demo shortcut */}
          <button
            onClick={onToggleAdminMode}
            className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1 transition-colors cursor-pointer ${
              isAdminMode 
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500/50'
            }`}
          >
            <Sliders className="w-3 h-3" />
            {isAdminMode ? 'Customer View' : 'Admin Workspace'}
          </button>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center gap-4 justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => { onNavigate('home'); if(isAdminMode) onToggleAdminMode(); }}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
            N
          </div>
          <div>
            <h1 className="font-sans font-black text-lg tracking-tight text-emerald-800 uppercase leading-none">
              Noman <span className="text-slate-400 font-medium">Market</span>
            </h1>
          </div>
        </div>

        {/* Search Bar - only show if not in admin mode */}
        {!isAdminMode ? (
          <div className="w-full md:max-w-md relative">
            <input
              type="text"
              placeholder="Search 5,000+ products (flour, ghee, fresh mutton)..."
              value={searchQuery}
              onChange={(e) => {
                onSearch(e.target.value);
                if (currentScreen !== 'products' && currentScreen !== 'home') {
                  onNavigate('products');
                }
              }}
              className="w-full bg-slate-100 border-none rounded-full py-2 px-4 pl-10 text-sm focus:ring-2 focus:ring-emerald-500 text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
            />
            <SearchIcon className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
          </div>
        ) : (
          <div className="text-slate-800 font-bold text-xs bg-slate-100 px-3 py-1 rounded border border-slate-200 uppercase tracking-wider font-mono">
            🔧 System Administration Console
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          {/* Location Picker */}
          {!isAdminMode && currentUser && (
            <div 
              onClick={() => onNavigate('profile')}
              className="hidden lg:flex flex-col items-end leading-none cursor-pointer text-right shrink-0"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Delivery to</span>
              <span className="text-xs font-semibold flex items-center gap-1 mt-0.5 text-slate-800">
                {userArea ? `${userArea.areaName}, ${userArea.city}` : 'DHA, Karachi'}
                <MapPin className="w-3 h-3 text-emerald-600" />
              </span>
            </div>
          )}

          <div className="hidden lg:block h-8 w-[1px] bg-slate-200"></div>

          {/* Wishlist */}
          {!isAdminMode && (
            <button
              onClick={() => onNavigate('wishlist')}
              className={`p-2 hover:bg-slate-100 rounded-full transition-colors relative cursor-pointer ${currentScreen === 'wishlist' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-600'}`}
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>
          )}

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors relative cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifs.length > 0 && (
                <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {unreadNotifs.length}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifDropdown && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-2">
                <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <span className="text-xs font-bold text-slate-700">Notifications</span>
                  {unreadNotifs.length > 0 && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold uppercase">
                      {unreadNotifs.length} New
                    </span>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.filter(n => n.userId === 'all' || (currentUser && (n.userId === currentUser.id || (currentUser.isAdmin && n.userId === 'admin')))).length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications
                      .filter(n => n.userId === 'all' || (currentUser && (n.userId === currentUser.id || (currentUser.isAdmin && n.userId === 'admin'))))
                      .slice(0, 5)
                      .map((notif) => (
                        <div key={notif.id} className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <div className="flex justify-between items-start mb-0.5">
                            <span className="text-xs font-bold text-slate-800">{notif.title}</span>
                            <span className="text-[9px] text-slate-400">{new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                  )}
                </div>
                <div className="px-4 py-1.5 border-t border-slate-100 text-center bg-slate-50">
                  <button 
                    onClick={() => {
                      useSuperMarketStore.getState().markNotificationsAsRead();
                      setShowNotifDropdown(false);
                      onNavigate('notifications');
                    }}
                    className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer"
                  >
                    Mark read & View All
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cart Badge - only show if not in admin mode */}
          {!isAdminMode && (
            <button
              onClick={() => onNavigate('cart')}
              className={`flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full font-bold text-xs border border-emerald-100 transition-all cursor-pointer hover:bg-emerald-100`}
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span>PKR {getCartTotal(useSuperMarketStore.getState()).toLocaleString()}.00</span>
              {cartCount > 0 && (
                <span className="bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile */}
          <button
            onClick={() => onNavigate(currentUser ? 'profile' : 'login')}
            className={`p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
              currentUser 
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100' 
                : 'border-slate-200 hover:bg-slate-100 text-slate-600'
            }`}
            title={currentUser ? 'My Account' : 'Sign In'}
          >
            <User className="w-5 h-5" />
          </button>

          {/* Sign Out Button */}
          {currentUser && (
            <button
              onClick={() => {
                setCurrentUser(null);
                onNavigate('home');
              }}
              className="p-2 hover:bg-red-50 text-red-500 hover:text-red-700 rounded-full transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

// Inline mini helper for total cart value
function getCartTotal(state: any) {
  return state.cart.reduce((sum: number, item: any) => {
    const variant = state.variants.find((v: any) => v.id === item.variantId);
    return sum + (variant ? variant.price * item.quantity : 0);
  }, 0);
}

// Inline search icon
function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx={11} cy={11} r={8} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.3-4.3" />
    </svg>
  );
}
