/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, ShoppingCart, Heart, Bell, User, MapPin, Sliders, ChevronRight, 
  Trash2, Plus, Minus, ArrowLeft, CheckCircle, CreditCard, AlertTriangle, HelpCircle, Clipboard
} from 'lucide-react';
import { useSuperMarketStore } from '../store';
import { Product, ProductVariant, Category, DeliveryArea, PaymentMethod } from '../types';
import ProductCard from './ProductCard';
import BannerSlider from './BannerSlider';

interface CustomerWorkspaceProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
  activeProductId?: string | null;
  setActiveProductId?: (id: string | null) => void;
  activeOrderId?: string | null;
}

export default function CustomerWorkspace({
  currentScreen,
  onNavigate,
  searchQuery,
  onSearch,
  activeProductId: propActiveProductId,
  setActiveProductId: propSetActiveProductId,
  activeOrderId
}: CustomerWorkspaceProps) {
  const {
    currentUser, categories, products, variants, deliveryAreas, cart, wishlist,
    orders, orderItems, notifications, addToCart, removeFromCart, updateCartQuantity,
    clearCart, toggleWishlist, placeOrder, login, signup, updateProfile
  } = useSuperMarketStore();

  // Active selected category filter for Product Listing
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Selected product ID for detailed modal/view
  const [localActiveProductId, setLocalActiveProductId] = useState<string | null>(null);
  const activeProductId = propActiveProductId !== undefined ? propActiveProductId : localActiveProductId;
  const setActiveProductId = propSetActiveProductId !== undefined ? propSetActiveProductId : setLocalActiveProductId;
  
  // Checkout variables
  const [checkoutName, setCheckoutName] = useState(currentUser?.name || '');
  const [checkoutPhone, setCheckoutPhone] = useState(currentUser?.phone || '');
  const [checkoutEmail, setCheckoutEmail] = useState(currentUser?.email || '');
  const [checkoutCity, setCheckoutCity] = useState(currentUser?.city || 'Karachi');
  const [checkoutAreaId, setCheckoutAreaId] = useState(currentUser?.areaId || '');
  const [checkoutAddress, setCheckoutAddress] = useState(currentUser?.address || '');
  const [checkoutPayment, setCheckoutPayment] = useState<PaymentMethod>('Cash on Delivery');
  const [checkoutTxnId, setCheckoutTxnId] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [checkoutSuccessOrderId, setCheckoutSuccessOrderId] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState('');

  // Login/Signup form variables
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCity, setRegCity] = useState('Karachi');
  const [regAreaId, setRegAreaId] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regError, setRegError] = useState('');

  // Filter products based on search or category
  const filteredProducts = products.filter(p => {
    if (!p.isActive) return false;
    const matchesCategory = selectedCategory === 'all' || p.categoryId === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Highlighted products for Home banner
  const featuredProducts = products.filter(p => p.isFeatured && p.isActive);

  // Mini Helpers
  const formatPKR = (num: number) => `Rs. ${num.toLocaleString()}`;

  // Find active area fee helper
  const selectedAreaFee = deliveryAreas.find(da => da.id === (checkoutAreaId || currentUser?.areaId))?.deliveryFee || 150;
  
  // Cart Subtotal
  const cartSubtotal = cart.reduce((sum, item) => {
    const variant = variants.find(v => v.id === item.variantId);
    return sum + (variant ? variant.price * item.quantity : 0);
  }, 0);

  const cartTotal = cartSubtotal + selectedAreaFee;

  // Handles checkout submission
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError('');

    if (!checkoutName || !checkoutPhone || !checkoutEmail || !checkoutAddress || !checkoutAreaId) {
      setCheckoutError('Please fill in all delivery details.');
      return;
    }

    if (checkoutPayment !== 'Cash on Delivery' && !checkoutTxnId.trim()) {
      setCheckoutError('Please enter your Easypaisa/JazzCash Transaction Reference ID.');
      return;
    }

    const res = placeOrder(
      checkoutName,
      checkoutPhone,
      checkoutEmail,
      checkoutAddress,
      checkoutCity,
      checkoutAreaId,
      checkoutPayment,
      checkoutPayment !== 'Cash on Delivery' ? `Txn Ref ID: ${checkoutTxnId}. ${checkoutNotes}` : checkoutNotes
    );

    if (res.success && res.orderId) {
      setCheckoutSuccessOrderId(res.orderId);
      setCheckoutTxnId('');
      setCheckoutNotes('');
    } else {
      setCheckoutError(res.message);
    }
  };

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail && !loginPhone) {
      setLoginError('Please provide your Email or Mobile Phone Number.');
      return;
    }

    const res = login(loginEmail, loginPhone);
    if (res.success && res.user) {
      // Sync checkout states
      setCheckoutName(res.user.name);
      setCheckoutPhone(res.user.phone);
      setCheckoutEmail(res.user.email);
      setCheckoutCity(res.user.city);
      setCheckoutAreaId(res.user.areaId);
      setCheckoutAddress(res.user.address);
      onNavigate('home');
    } else {
      setLoginError(res.message);
    }
  };

  // Registration handler
  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName || !regEmail || !regPhone || !regAddress || !regAreaId) {
      setRegError('All fields are required for signing up.');
      return;
    }

    const res = signup(regName, regEmail, regPhone, regCity, regAreaId, regAddress);
    if (res.success && res.user) {
      setCheckoutName(res.user.name);
      setCheckoutPhone(res.user.phone);
      setCheckoutEmail(res.user.email);
      setCheckoutCity(res.user.city);
      setCheckoutAreaId(res.user.areaId);
      setCheckoutAddress(res.user.address);
      onNavigate('home');
    } else {
      setRegError(res.message);
    }
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full text-left" id="customer-workspace">
      
      {/* 1. HOME SCREEN */}
      {currentScreen === 'home' && (
        <div className="space-y-8 animate-fade-in">
          {/* Hero Banner Slider */}
          <BannerSlider onCategorySelect={(catId) => {
            setSelectedCategory(catId);
            onNavigate('products');
          }} />

          {/* Categories Horizontal grid */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-sans font-extrabold text-lg sm:text-xl text-gray-900">
                Explore Categories
              </h2>
              <button 
                onClick={() => { setSelectedCategory('all'); onNavigate('products'); }}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    onNavigate('products');
                  }}
                  className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer hover:border-emerald-200 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors mb-2">
                    {/* Simplified dynamic icon */}
                    <span className="text-lg font-bold">{cat.name.charAt(0)}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-800 line-clamp-1">{cat.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured / Best Sellers */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-sans font-extrabold text-lg sm:text-xl text-gray-900">
                Featured Best Sellers
              </h2>
              <span className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                Fresh Stock
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={(pid) => {
                    setActiveProductId(pid);
                  }} 
                />
              ))}
            </div>
          </div>

          {/* Sasti Ghee & Flour Banner (Local branding) */}
          <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md shadow-amber-100 border border-amber-400">
            <div>
              <span className="bg-amber-900/40 text-amber-100 font-extrabold text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-widest">Beat Inflation (Mehangai)</span>
              <h3 className="text-xl sm:text-2xl font-sans font-black mt-2">Bumper Discounts on Kitchen Staples!</h3>
              <p className="text-amber-50 text-xs sm:text-sm mt-1 max-w-lg font-medium">Buy pure Chakki Wheat Flour (Atta), premium aged Basmati Rice, and high quality Banaspati Ghee with heavy discounts.</p>
            </div>
            <button 
              onClick={() => { setSelectedCategory('cat-2'); onNavigate('products'); }}
              className="bg-white text-amber-950 px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-amber-50 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
            >
              Order Ration Pack
            </button>
          </div>
        </div>
      )}

      {/* 2. PRODUCT LISTING */}
      {currentScreen === 'products' && (
        <div className="space-y-6 animate-fade-in">
          {/* Header & Categories Picker */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="font-sans font-extrabold text-xl text-gray-900">
                {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">Found {filteredProducts.length} high quality supermarket items</p>
            </div>
            {/* Quick Filter */}
            <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer shrink-0 transition-colors ${
                  selectedCategory === 'all' 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer shrink-0 transition-colors ${
                    selectedCategory === cat.id 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Products */}
          {filteredProducts.length === 0 ? (
            <div className="bg-gray-50 rounded-xl p-12 text-center border border-gray-100">
              <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-sm">No items found</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">We couldn’t find any match for your selection. Try checking spelling or explore other categories.</p>
              <button 
                onClick={() => { setSelectedCategory('all'); onSearch(''); }}
                className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={(pid) => setActiveProductId(pid)} 
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. CART OVERVIEW */}
      {currentScreen === 'cart' && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-12 text-center border border-gray-100 max-w-md mx-auto">
              <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-sm">Your cart is empty</h3>
              <p className="text-xs text-gray-400 mt-1">Add items from the store to satisfy your grocery needs!</p>
              <button 
                onClick={() => onNavigate('home')}
                className="mt-6 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items List */}
              <div className="lg:col-span-2 space-y-3">
                {cart.map((item) => {
                  const product = products.find(p => p.id === item.productId);
                  const variant = variants.find(v => v.id === item.variantId);
                  if (!product || !variant) return null;

                  return (
                    <div 
                      key={item.variantId}
                      className="bg-white border border-gray-100 rounded-xl p-4 flex gap-4 items-center justify-between"
                    >
                      <div className="flex gap-3 items-center">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="w-16 h-16 object-cover rounded-lg bg-gray-50 shrink-0 border border-gray-100"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-1">{product.name}</h4>
                          <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded font-bold uppercase mt-1 inline-block">
                            {variant.name} ({variant.sizeWeightVolume} {variant.unit})
                          </span>
                          <div className="text-xs text-gray-500 mt-1">
                            SKU: <span className="font-mono text-[10px]">{variant.sku}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-gray-200 rounded-lg p-0.5">
                          <button 
                            onClick={() => updateCartQuantity(item.variantId, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded text-gray-500 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-gray-800">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.variantId, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded text-gray-500 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price calculation */}
                        <div className="text-right min-w-[80px]">
                          <div className="text-xs text-gray-400">Rs. {variant.price} ea</div>
                          <div className="text-sm font-bold text-emerald-700">{formatPKR(variant.price * item.quantity)}</div>
                        </div>

                        {/* Delete button */}
                        <button 
                          onClick={() => removeFromCart(item.variantId)}
                          className="text-gray-400 hover:text-red-500 p-1 rounded hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                
                {/* Clear Cart Button */}
                <div className="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-2 border border-gray-100">
                  <span className="text-xs text-gray-500">Need to start fresh?</span>
                  <button 
                    onClick={clearCart}
                    className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline cursor-pointer"
                  >
                    Empty Shopping Cart
                  </button>
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm h-fit space-y-6">
                <h3 className="font-bold text-gray-800 text-sm border-b border-gray-50 pb-2">Order Summary</h3>
                
                {/* Cart calculations */}
                <div className="space-y-3.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold text-gray-800">{formatPKR(cartSubtotal)}</span>
                  </div>
                  
                  {/* Local City Area Delivery Preview */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Delivery Fee ({checkoutCity}):</span>
                      <span className="font-bold text-gray-800">{formatPKR(selectedAreaFee)}</span>
                    </div>
                    {currentUser ? (
                      <div className="text-[10px] text-gray-400 bg-gray-50 p-2 rounded leading-relaxed border border-gray-100">
                        Shipping to: <span className="font-bold text-gray-600">{deliveryAreas.find(da => da.id === currentUser.areaId)?.areaName || 'Your saved area'}</span>
                      </div>
                    ) : (
                      <div className="text-[10px] text-emerald-600 font-medium">
                        Log in or select delivery area at checkout to update delivery rates.
                      </div>
                    )}
                  </div>
                  
                  <div className="h-px bg-gray-100" />
                  
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-gray-800">Total Amount:</span>
                    <span className="font-black text-emerald-700 text-base">{formatPKR(cartTotal)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigate(currentUser ? 'checkout' : 'login')}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. CHECKOUT SCREEN */}
      {currentScreen === 'checkout' && (
        <div className="space-y-6 animate-fade-in">
          <button 
            onClick={() => onNavigate('cart')}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Cart</span>
          </button>

          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            Secure Order Checkout
          </h2>

          {checkoutSuccessOrderId ? (
            <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-200 max-w-lg mx-auto space-y-4">
              <CheckCircle className="w-14 h-14 text-emerald-600 mx-auto" />
              <div>
                <h3 className="text-lg font-bold text-emerald-950">Alhamdulillah! Order Placed</h3>
                <p className="text-xs text-emerald-800 mt-1">Your order has been registered successfully on our platform.</p>
                <div className="bg-white border border-emerald-200 py-3 px-4 rounded-xl font-mono text-xs font-extrabold text-emerald-700 mt-4 inline-block tracking-wider">
                  ORDER ID: #{checkoutSuccessOrderId}
                </div>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed max-w-sm mx-auto">
                Stock has been reserved. Our customer agent will call you on <span className="font-bold text-gray-700">{checkoutPhone}</span> to confirm dispatch schedule.
              </p>
              <div className="pt-2 flex gap-3">
                <button 
                  onClick={() => { setCheckoutSuccessOrderId(null); onNavigate('orders'); }}
                  className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  View My Orders
                </button>
                <button 
                  onClick={() => { setCheckoutSuccessOrderId(null); onNavigate('home'); }}
                  className="w-full py-2 bg-white hover:bg-gray-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-lg cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Delivery Address & Details Form */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="font-bold text-gray-800 text-sm border-b border-gray-50 pb-2">1. Delivery Address Information</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Receiver’s Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutName}
                        onChange={(e) => setCheckoutName(e.target.value)}
                        placeholder="e.g. Muhammad Noman"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Mobile Phone (Jazz/Telenor/Zong)</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutPhone}
                        onChange={(e) => setCheckoutPhone(e.target.value)}
                        placeholder="e.g. 03001234567"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs font-mono text-gray-700 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={checkoutEmail}
                        onChange={(e) => setCheckoutEmail(e.target.value)}
                        placeholder="e.g. name@domain.com"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Select City</label>
                      <select 
                        value={checkoutCity}
                        onChange={(e) => {
                          const newCity = e.target.value;
                          setCheckoutCity(newCity);
                          // Reset area to first of that city
                          const cityAreas = deliveryAreas.filter(da => da.city === newCity);
                          if (cityAreas.length > 0) setCheckoutAreaId(cityAreas[0].id);
                        }}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                      >
                        <option value="Karachi">Karachi</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Islamabad">Islamabad</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1 font-sans">Select Specific Delivery Area (determines delivery rate)</label>
                    <select 
                      value={checkoutAreaId}
                      required
                      onChange={(e) => setCheckoutAreaId(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="">-- Choose your area --</option>
                      {deliveryAreas.filter(da => da.city === checkoutCity).map(area => (
                        <option key={area.id} value={area.id}>
                          {area.areaName} - Rs. {area.deliveryFee} fee ({area.estimatedTime})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Complete House / Street Address</label>
                    <textarea 
                      rows={3}
                      required
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                      placeholder="House No, Apartment Block, Road, Landmark..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Payment Option Form */}
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="font-bold text-gray-800 text-sm border-b border-gray-50 pb-2">2. Payment MVP Options</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* COD */}
                    <div 
                      onClick={() => setCheckoutPayment('Cash on Delivery')}
                      className={`border rounded-xl p-4 cursor-pointer text-center space-y-2 transition-all ${
                        checkoutPayment === 'Cash on Delivery' 
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-xs' 
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                        Rs
                      </div>
                      <h4 className="font-bold text-xs text-gray-800">Cash on Delivery</h4>
                      <p className="text-[10px] text-gray-400">Pay when grocery arrives</p>
                    </div>

                    {/* Easypaisa */}
                    <div 
                      onClick={() => setCheckoutPayment('Easypaisa manual')}
                      className={`border rounded-xl p-4 cursor-pointer text-center space-y-2 transition-all ${
                        checkoutPayment === 'Easypaisa manual' 
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-xs' 
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto font-black text-[10px]">
                        EP
                      </div>
                      <h4 className="font-bold text-xs text-gray-800">Easypaisa (Manual)</h4>
                      <p className="text-[10px] text-gray-400">Transfer & paste TRID</p>
                    </div>

                    {/* JazzCash */}
                    <div 
                      onClick={() => setCheckoutPayment('JazzCash manual')}
                      className={`border rounded-xl p-4 cursor-pointer text-center space-y-2 transition-all ${
                        checkoutPayment === 'JazzCash manual' 
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-xs' 
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="w-8 h-8 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto font-black text-[10px]">
                        JC
                      </div>
                      <h4 className="font-bold text-xs text-gray-800">JazzCash (Manual)</h4>
                      <p className="text-[10px] text-gray-400">Transfer & paste TRID</p>
                    </div>
                  </div>

                  {/* Manual Account Details */}
                  {checkoutPayment !== 'Cash on Delivery' && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5">
                      <div className="flex gap-2 items-start">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div className="text-[11px] text-slate-600 leading-relaxed">
                          Please open your {checkoutPayment === 'Easypaisa manual' ? 'Easypaisa' : 'JazzCash'} App, transfer the total billing amount of <span className="font-extrabold text-emerald-700">{formatPKR(cartTotal)}</span> to the merchant account listed below, and enter your receipt Transaction Reference ID.
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3 rounded-lg border border-slate-100">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block">Merchant Name</span>
                          <span className="text-xs font-bold text-gray-800">Noman Super Market</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block">Mobile Account No.</span>
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-mono font-bold text-emerald-700">0300-1234567</span>
                            <button 
                              type="button"
                              onClick={() => { navigator.clipboard.writeText('03001234567'); alert('Copied!'); }}
                              className="text-gray-400 hover:text-gray-600 cursor-pointer p-0.5"
                              title="Copy Number"
                            >
                              <Clipboard className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] uppercase font-black text-slate-700 block mb-1">
                          Enter 11-Digit Transaction Reference ID (TRID) <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="text"
                          required
                          value={checkoutTxnId}
                          onChange={(e) => setCheckoutTxnId(e.target.value)}
                          placeholder="e.g. 23871928371 or JZ9283182"
                          className="w-full border border-slate-200 bg-white rounded-lg px-3 py-2 text-xs font-mono font-bold text-gray-700 focus:ring-1 focus:ring-emerald-500 uppercase"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Special Delivery Instructions / Ration Notes</label>
                    <input 
                      type="text" 
                      value={checkoutNotes}
                      onChange={(e) => setCheckoutNotes(e.target.value)}
                      placeholder="e.g. Ring doorbell twice, deliver near Clifton park..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Order Checkout Summary Checklist */}
              <div className="space-y-6">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="font-bold text-gray-800 text-sm border-b border-gray-50 pb-2">3. Review Order</h3>
                  
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {cart.map((item) => {
                      const product = products.find(p => p.id === item.productId);
                      const variant = variants.find(v => v.id === item.variantId);
                      if (!product || !variant) return null;

                      return (
                        <div key={item.variantId} className="flex justify-between items-start text-xs">
                          <div className="max-w-[70%]">
                            <h4 className="font-bold text-gray-800 line-clamp-1">{product.name}</h4>
                            <span className="text-[10px] text-gray-400 font-medium">{variant.name} × {item.quantity}</span>
                          </div>
                          <span className="font-bold text-gray-700">{formatPKR(variant.price * item.quantity)}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="h-px bg-gray-100" />

                  {/* Calculations */}
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Ration Subtotal:</span>
                      <span className="font-bold text-gray-800">{formatPKR(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery ({checkoutCity}):</span>
                      <span className="font-bold text-gray-800">{formatPKR(selectedAreaFee)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-black border-t border-gray-50 pt-2 text-emerald-800">
                      <span>Total Invoice:</span>
                      <span>{formatPKR(cartTotal)}</span>
                    </div>
                  </div>

                  {checkoutError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg border border-red-100 text-xs font-bold leading-relaxed">
                      {checkoutError}
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Place Order (PKR DEDUCT STOCK)</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}

      {/* 5. USER PROFILE & ADDRESS MANAGEMENT */}
      {currentScreen === 'profile' && (
        <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            My Profile & Delivery Areas
          </h2>

          {currentUser ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 font-extrabold text-xl rounded-full flex items-center justify-center">
                  {currentUser.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">{currentUser.name}</h3>
                  <p className="text-xs text-gray-400">{currentUser.email} • {currentUser.phone}</p>
                </div>
              </div>

              {/* Form to update details */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h4 className="font-bold text-xs text-gray-700 uppercase tracking-wider">Update Shipping Location</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Shipping City</label>
                    <select
                      value={currentUser.city}
                      onChange={(e) => {
                        const city = e.target.value;
                        const cityAreas = deliveryAreas.filter(da => da.city === city);
                        updateProfile({ 
                          city, 
                          areaId: cityAreas.length > 0 ? cityAreas[0].id : '' 
                        });
                      }}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700"
                    >
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Delivery Area Zone</label>
                    <select
                      value={currentUser.areaId}
                      onChange={(e) => updateProfile({ areaId: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700"
                    >
                      {deliveryAreas.filter(da => da.city === currentUser.city).map(area => (
                        <option key={area.id} value={area.id}>
                          {area.areaName} - Rs. {area.deliveryFee} Fee
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Standard Full Address</label>
                  <textarea
                    rows={2}
                    value={currentUser.address}
                    onChange={(e) => updateProfile({ address: e.target.value })}
                    placeholder="Enter complete shipping parameters"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700"
                  />
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-[11px] text-emerald-800">
                  ⚡ Changes are saved locally and synced automatically with subsequent order placements.
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center max-w-sm mx-auto">
              <User className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <h3 className="font-bold text-gray-800 text-sm">Not Signed In</h3>
              <p className="text-xs text-gray-400 mt-1">Please sign in to view your profile and orders.</p>
              <button 
                onClick={() => onNavigate('login')}
                className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Sign In Now
              </button>
            </div>
          )}
        </div>
      )}

      {/* 6. LOGIN / PORTAL */}
      {currentScreen === 'login' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto animate-fade-in py-6">
          {/* Sign In */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-black text-gray-900 text-lg">Customer Portal Sign In</h3>
            <p className="text-xs text-gray-400">Welcome back! Sign in instantly to access saved areas & cart synchronization.</p>
            
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Registered Email</label>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. nomankhan20322@gmail.com"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Mobile Number</label>
                <input 
                  type="text" 
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="e.g. 03001234567"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              {loginError && (
                <p className="text-[11px] font-bold text-red-600 bg-red-50 p-2 rounded border border-red-100">{loginError}</p>
              )}

              <button 
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-md cursor-pointer"
              >
                Sign In Securely
              </button>
            </form>

            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Demo Quick Profiles (Prefilled)</span>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { setLoginEmail('nomankhan20322@gmail.com'); setLoginPhone('03001234567'); }}
                  className="text-left text-xs text-emerald-700 hover:underline cursor-pointer"
                >
                  👤 Load Customer Profile (Noman Khan)
                </button>
                <button
                  onClick={() => { setLoginEmail('admin@nomansupermarket.com'); setLoginPhone('03217654321'); }}
                  className="text-left text-xs text-amber-700 hover:underline cursor-pointer"
                >
                  ⚙️ Load Administrator Profile (Noman Admin)
                </button>
              </div>
            </div>
          </div>

          {/* Sign Up */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-black text-gray-900 text-lg">Create New Account</h3>
            <p className="text-xs text-gray-400">Join Noman Super Market to track orders and save standard delivery parameters.</p>
            
            <form onSubmit={handleRegSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Noman Khan"
                    className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Mobile Phone No.</label>
                  <input 
                    type="text" 
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="e.g. 03001234567"
                    className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Email</label>
                  <input 
                    type="email" 
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.g. noman@domain.com"
                    className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">City</label>
                  <select 
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                  >
                    <option value="Karachi">Karachi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Islamabad">Islamabad</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Delivery Area Zone</label>
                <select 
                  value={regAreaId}
                  required
                  onChange={(e) => setRegAreaId(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                >
                  <option value="">-- Choose your area --</option>
                  {deliveryAreas.filter(da => da.city === regCity).map(area => (
                    <option key={area.id} value={area.id}>
                      {area.areaName} - Rs. {area.deliveryFee} Fee
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Street Address</label>
                <input 
                  type="text" 
                  required
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  placeholder="Complete home or office delivery address"
                  className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-700 focus:ring-1"
                />
              </div>

              {regError && (
                <p className="text-[11px] font-bold text-red-600 bg-red-50 p-2 rounded border border-red-100">{regError}</p>
              )}

              <button 
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-md cursor-pointer"
              >
                Sign Up & Register
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. PAST ORDERS & DETAIL VIEWS */}
      {currentScreen === 'orders' && (
        <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            {activeOrderId ? 'Order Details & Receipt' : 'My Past Orders'}
          </h2>

          {activeOrderId ? (
            <div className="space-y-4">
              <button 
                onClick={() => onNavigate('orders')}
                className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-extrabold cursor-pointer mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to My Orders
              </button>
              {(() => {
                const order = orders.find(o => o.id === activeOrderId);
                if (!order) {
                  return (
                    <div className="bg-gray-50 border border-slate-200 rounded-2xl p-8 text-center">
                      <p className="text-xs text-slate-400">Order not found.</p>
                    </div>
                  );
                }
                const items = orderItems.filter(oi => oi.orderId === order.id);
                return (
                  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">ORDER PLACED: {new Date(order.createdAt).toLocaleString()}</span>
                        <h4 className="font-sans font-black text-sm text-slate-800">ID: #{order.id}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                          order.orderStatus === 'Delivered' 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
                            : order.orderStatus === 'Cancelled' 
                            ? 'bg-red-50 text-red-800 border-red-100' 
                            : 'bg-amber-50 text-amber-800 border-amber-100 animate-pulse'
                        }`}>
                          Status: {order.orderStatus}
                        </span>
                        <span className="text-[10px] bg-slate-100 text-slate-800 border border-slate-200 px-2 py-0.5 rounded uppercase font-bold">
                          {order.paymentMethod}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Ordered Items</span>
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs border-b border-slate-50 pb-2">
                          <span className="text-slate-700 font-medium">
                            {item.productName} <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{item.variantName}</span> × {item.quantity}
                          </span>
                          <span className="font-bold text-slate-800">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/60 text-xs mt-4">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Delivery Address</span>
                        <p className="font-semibold text-slate-800 leading-tight">{order.customerName}</p>
                        <p className="text-slate-600 mt-1">{order.deliveryAddress}</p>
                        <p className="text-slate-600">{order.customerPhone}</p>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Ration Details</span>
                        <p className="text-slate-600"><span className="font-semibold">Subtotal:</span> Rs. {order.subtotal.toLocaleString()}</p>
                        <p className="text-slate-600"><span className="font-semibold">Delivery:</span> Rs. {order.deliveryFee.toLocaleString()}</p>
                        <p className="font-black text-emerald-800 mt-1">Total: Rs. {order.totalAmount.toLocaleString()}</p>
                      </div>
                    </div>

                    {order.orderStatus === 'Pending' && (
                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm('Are you sure you want to cancel this order? This will restore stock in the catalog.')) {
                              useSuperMarketStore.getState().updateOrderStatus(order.id, 'Cancelled');
                            }
                          }}
                          className="px-3 py-1.5 text-xs border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-bold transition-colors cursor-pointer"
                        >
                          Cancel Order & Restore Stock
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          ) : (!currentUser) ? (
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center">
              <p className="text-xs text-gray-400">Please sign in to inspect order records.</p>
            </div>
          ) : orders.filter(o => o.userId === currentUser.id).length === 0 ? (
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 text-center">
              <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-sm">No orders placed yet</h3>
              <p className="text-xs text-gray-400 mt-1">Once you order, ration receipts and delivery trackers will appear here.</p>
              <button 
                onClick={() => onNavigate('home')}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.filter(o => o.userId === currentUser.id).map((order) => {
                const items = orderItems.filter(oi => oi.orderId === order.id);

                return (
                  <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-xs space-y-4">
                    {/* Top Order Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-50 pb-3">
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block">ORDER PLACED: {new Date(order.createdAt).toLocaleDateString()}</span>
                        <h4 className="font-bold text-xs sm:text-sm text-gray-800">ID: #{order.id}</h4>
                      </div>
                      
                      {/* Status Badges */}
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                          order.orderStatus === 'Delivered' 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
                            : order.orderStatus === 'Cancelled' 
                            ? 'bg-red-50 text-red-800 border-red-100' 
                            : 'bg-amber-50 text-amber-800 border-amber-100 animate-pulse'
                        }`}>
                          Status: {order.orderStatus}
                        </span>
                        
                        <span className="text-[10px] bg-slate-100 text-slate-800 border border-slate-200 px-2 py-0.5 rounded uppercase font-bold">
                          {order.paymentMethod}
                        </span>
                      </div>
                    </div>

                    {/* Order Items Snapshots */}
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs">
                          <span className="text-gray-700 font-medium">
                            {item.productName} <span className="text-[10px] bg-gray-100 text-gray-600 px-1 py-0.2 rounded font-bold">{item.variantName}</span> × {item.quantity}
                          </span>
                          <span className="font-bold text-gray-800">{formatPKR(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Total Invoice & Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-gray-50 pt-3">
                      <div className="text-xs text-gray-500">
                        Total Invoice: <span className="font-extrabold text-emerald-800 text-sm">{formatPKR(order.totalAmount)}</span> <span className="text-[10px] text-gray-400">({formatPKR(order.deliveryFee)} delivery fee included)</span>
                      </div>
                      
                      {/* Cancel order with stock restore */}
                      {order.orderStatus === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm('Are you sure you want to cancel this order? This will restore stock in the catalog.')) {
                              useSuperMarketStore.getState().updateOrderStatus(order.id, 'Cancelled');
                            }
                          }}
                          className="px-3 py-1 text-xs border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-bold transition-colors cursor-pointer"
                        >
                          Cancel Order & Restore Stock
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 8. BROWSE CATEGORIES */}
      {currentScreen === 'categories' && (
        <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-sans font-black text-xl text-slate-850">
              Explore Categories
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Choose a category to browse our sasti and premium ration items</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {categories.map((cat) => {
              const catProducts = products.filter(p => p.categoryId === cat.id && p.isActive);
              return (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    onNavigate('products');
                  }}
                  className="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group"
                >
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 mb-3 text-2xl font-black">
                    {cat.name.charAt(0)}
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">{cat.name}</h3>
                  <span className="text-[10px] text-slate-400 font-bold mt-1 bg-slate-50 px-2.5 py-0.5 rounded-full border border-slate-100">
                    {catProducts.length} Items
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 9. WISHLIST */}
      {currentScreen === 'wishlist' && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            My Saved Favorites (Wishlist)
          </h2>

          {wishlist.length === 0 ? (
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 text-center max-w-sm mx-auto">
              <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 text-sm">Wishlist is empty</h3>
              <p className="text-xs text-gray-400 mt-1">Tap hearts on catalog products to save your favorite monthly ration packs here.</p>
              <button 
                onClick={() => onNavigate('home')}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Go Back Home
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.filter(p => wishlist.includes(p.id) && p.isActive).map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={(pid) => setActiveProductId(pid)} 
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 9. NOTIFICATIONS VIEW */}
      {currentScreen === 'notifications' && (
        <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
          <h2 className="font-sans font-extrabold text-xl text-gray-900 border-b border-gray-100 pb-3">
            Supermarket Promotions & Alerts
          </h2>

          <div className="space-y-3">
            {notifications.filter(n => n.userId === 'all' || (currentUser && (n.userId === currentUser.id || (currentUser.isAdmin && n.userId === 'admin')))).map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 rounded-xl border flex items-start gap-3.5 transition-colors ${
                  notif.type === 'promo' 
                    ? 'bg-amber-50 border-amber-100 text-amber-950' 
                    : notif.type === 'stock'
                    ? 'bg-red-50 border-red-100 text-red-950'
                    : 'bg-emerald-50 border-emerald-100 text-emerald-950'
                }`}
              >
                <div className="mt-0.5">
                  <Bell className="w-4 h-4 shrink-0" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-xs sm:text-sm">{notif.title}</h4>
                    <span className="text-[9px] font-bold text-gray-400">{new Date(notif.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DETAILED PRODUCT VARIANTS MODAL (IF SELECTING ACTIVE PRODUCT) */}
      {activeProductId && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setActiveProductId(null)}>
          {/* Modal Container */}
          {(() => {
            const product = products.find(p => p.id === activeProductId);
            if (!product) return null;

            const productVariants = variants.filter(v => v.productId === product.id && v.isActive);
            return (
              <div 
                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden text-left border border-gray-100 animate-scale-up"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-56 bg-gray-100 flex items-center justify-center">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button 
                    onClick={() => setActiveProductId(null)}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded font-black uppercase tracking-wider mb-1 inline-block">
                      Original Pakistani Stock
                    </span>
                    <h3 className="font-sans font-extrabold text-lg text-gray-900 leading-snug">{product.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{product.description}</p>
                  </div>

                  {/* Dynamic variants display */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-600 block mb-1">Available Variants & Pack Sizes:</span>
                    {productVariants.map((v) => {
                      const isLow = v.stockQuantity <= v.lowStockThreshold;
                      const isOut = v.stockQuantity <= 0;

                      return (
                        <div 
                          key={v.id} 
                          className="border border-gray-100 rounded-xl p-3 flex justify-between items-center bg-gray-50"
                        >
                          <div>
                            <span className="font-bold text-xs text-gray-800">{v.name}</span>
                            <div className="text-[10px] text-gray-400 mt-0.5">
                              SKU: <span className="font-mono">{v.sku}</span> | Volume: {v.sizeWeightVolume} {v.unit}
                            </div>
                            {isOut ? (
                              <span className="text-[9px] text-red-600 bg-red-50 font-bold px-1 rounded block mt-1">Out of Stock</span>
                            ) : isLow ? (
                              <span className="text-[9px] text-amber-600 bg-amber-50 font-bold px-1 rounded block mt-1 animate-pulse">Low Stock ({v.stockQuantity} items left)</span>
                            ) : (
                              <span className="text-[9px] text-emerald-600 font-bold block mt-1">Stock: {v.stockQuantity} items available</span>
                            )}
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <span className="font-sans font-black text-emerald-700 text-sm block">Rs. {v.price}</span>
                              {v.compareAtPrice && v.compareAtPrice > v.price && (
                                <span className="text-[10px] text-gray-400 line-through">Rs. {v.compareAtPrice}</span>
                              )}
                            </div>

                            <button
                              disabled={isOut}
                              onClick={() => {
                                const res = addToCart(product.id, v.id, 1);
                                if (res.success) {
                                  alert('Added to Cart!');
                                } else {
                                  alert(res.message);
                                }
                              }}
                              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                                isOut 
                                  ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                                  : 'bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border-emerald-100'
                              }`}
                            >
                              <ShoppingCart className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

    </div>
  );
}
