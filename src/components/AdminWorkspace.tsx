/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Folder, Plus, Edit2, Trash2, Package, Shield, AlertTriangle, TrendingUp, Check, 
  Map, Image, Users, ShoppingBag, FileText, BarChart2, PlusCircle, RefreshCw 
} from 'lucide-react';
import { useSuperMarketStore } from '../store';
import { Category, Product, ProductVariant, DeliveryArea, Banner, OrderStatus, PaymentMethod } from '../types';

interface AdminWorkspaceProps {
  currentTab: string;
}

export default function AdminWorkspace({ currentTab }: AdminWorkspaceProps) {
  const {
    categories, products, variants, deliveryAreas, banners, orders, orderItems, userProfiles,
    addCategory, editCategory, deleteCategory,
    addProduct, editProduct, deleteProduct,
    addVariant, editVariant, deleteVariant, adjustStockQuantity,
    updateOrderStatus, addBanner, editBanner, deleteBanner,
    addDeliveryArea, editDeliveryArea, deleteDeliveryArea,
    notifications
  } = useSuperMarketStore();

  // Active edit item states
  const [activeEditCatId, setActiveEditCatId] = useState<string | null>(null);
  const [activeEditProdId, setActiveEditProdId] = useState<string | null>(null);
  const [activeEditVarId, setActiveEditVarId] = useState<string | null>(null);
  const [activeEditBannerId, setActiveEditBannerId] = useState<string | null>(null);
  const [activeEditAreaId, setActiveEditAreaId] = useState<string | null>(null);

  // Form states - Category
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('Apple');
  const [catImage, setCatImage] = useState('');

  // Form states - Product
  const [prodCatId, setProdCatId] = useState(categories[0]?.id || '');
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg, setProdImg] = useState('');
  const [prodActive, setProdActive] = useState(true);

  // Form states - Variant
  const [varProdId, setVarProdId] = useState(products[0]?.id || '');
  const [varName, setVarName] = useState('');
  const [varPrice, setVarPrice] = useState(100);
  const [varComparePrice, setVarComparePrice] = useState<number | undefined>(undefined);
  const [varUnit, setVarUnit] = useState('Kg');
  const [varSize, setVarSize] = useState('1');
  const [varSku, setVarSku] = useState('');
  const [varStock, setVarStock] = useState(50);
  const [varThreshold, setVarThreshold] = useState(5);

  // Form states - Banner
  const [banTitle, setBanTitle] = useState('');
  const [banSubtitle, setBanSubtitle] = useState('');
  const [banImg, setBanImg] = useState('');
  const [banCatId, setBanCatId] = useState('');

  // Form states - Delivery Area
  const [areaCity, setAreaCity] = useState('Karachi');
  const [areaName, setAreaName] = useState('');
  const [areaFee, setAreaFee] = useState(150);
  const [areaTime, setAreaTime] = useState('2-4 hours');

  // Computed metrics
  const totalSales = orders
    .filter(o => o.orderStatus !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'Pending').length;
  const totalCustomers = userProfiles.filter(u => !u.isAdmin).length;
  const lowStockVariants = variants.filter(v => v.stockQuantity <= v.lowStockThreshold);

  // Form handlers
  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    if (activeEditCatId) {
      editCategory(activeEditCatId, catName, catIcon, catImage);
      setActiveEditCatId(null);
    } else {
      addCategory(catName, catIcon, catImage);
    }
    setCatName('');
    setCatImage('');
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;

    if (activeEditProdId) {
      editProduct(activeEditProdId, prodCatId, prodName, prodDesc, prodImg, prodActive);
      setActiveEditProdId(null);
    } else {
      addProduct(prodCatId, prodName, prodDesc, prodImg);
    }
    setProdName('');
    setProdDesc('');
    setProdImg('');
  };

  const handleAddVariantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!varName.trim() || !varSku.trim()) return;

    const variantData = {
      productId: varProdId,
      name: varName,
      price: Number(varPrice),
      compareAtPrice: varComparePrice ? Number(varComparePrice) : undefined,
      unit: varUnit,
      sizeWeightVolume: varSize,
      sku: varSku.toUpperCase(),
      stockQuantity: Number(varStock),
      lowStockThreshold: Number(varThreshold),
      isActive: true
    };

    if (activeEditVarId) {
      editVariant(activeEditVarId, variantData);
      setActiveEditVarId(null);
    } else {
      addVariant(variantData);
    }
    setVarName('');
    setVarSku('');
    setVarPrice(100);
    setVarComparePrice(undefined);
    setVarStock(50);
  };

  const handleAddBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!banTitle.trim() || !banImg.trim()) return;

    if (activeEditBannerId) {
      editBanner(activeEditBannerId, banTitle, banSubtitle, banImg, banCatId || undefined);
      setActiveEditBannerId(null);
    } else {
      addBanner(banTitle, banSubtitle, banImg, banCatId || undefined);
    }
    setBanTitle('');
    setBanSubtitle('');
    setBanImg('');
    setBanCatId('');
  };

  const handleAddAreaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!areaName.trim()) return;

    if (activeEditAreaId) {
      editDeliveryArea(activeEditAreaId, areaCity, areaName, Number(areaFee), areaTime);
      setActiveEditAreaId(null);
    } else {
      addDeliveryArea(areaCity, areaName, Number(areaFee), areaTime);
    }
    setAreaName('');
    setAreaFee(150);
    setAreaTime('2-4 hours');
  };

  return (
    <div className="w-full space-y-8 text-left animate-fade-in" id="admin-workspace">
      
      {/* 1. DASHBOARD OVERVIEW METRICS */}
      {currentTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Headline */}
          <div>
            <h2 className="font-sans font-black text-2xl text-slate-900">System Dashboard Overview</h2>
            <p className="text-xs text-slate-500 mt-1">Real-time supervision of Noman Super Market checkout metrics, Pakistan orders dispatch status, and stock levels.</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Sales Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Total Sales Revenue</span>
                <span className="text-xl sm:text-2xl font-sans font-black text-emerald-700 mt-1 block">Rs. {totalSales.toLocaleString()}</span>
                <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-1.5 py-0.5 rounded font-bold uppercase mt-2 inline-block">Active Orders</span>
              </div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Orders Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Total Invoice Orders</span>
                <span className="text-xl sm:text-2xl font-sans font-black text-slate-800 mt-1 block">{orders.length} Orders</span>
                <span className="text-[9px] bg-amber-50 text-amber-800 border border-amber-100 px-1.5 py-0.5 rounded font-bold uppercase mt-2 inline-block">
                  {pendingOrdersCount} Pending Dispatch
                </span>
              </div>
              <div className="w-12 h-12 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>

            {/* Low stock Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Low Stock Alerts</span>
                <span className="text-xl sm:text-2xl font-sans font-black text-red-600 mt-1 block">{lowStockVariants.length} Items</span>
                <span className="text-[9px] bg-red-50 text-red-800 border border-red-100 px-1.5 py-0.5 rounded font-bold uppercase mt-2 inline-block">
                  Action Required
                </span>
              </div>
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>

            {/* Customers Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Active Customers</span>
                <span className="text-xl sm:text-2xl font-sans font-black text-slate-800 mt-1 block">{totalCustomers} Profiles</span>
                <span className="text-[9px] bg-sky-50 text-sky-800 border border-sky-100 px-1.5 py-0.5 rounded font-bold uppercase mt-2 inline-block">
                  Pakistan Regions
                </span>
              </div>
              <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Visual Sales Report & High-Performance SVG Graph */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-emerald-600" />
                  <span>Variant Popularity & Stock Depletion Report</span>
                </h3>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Updated Live</span>
              </div>

              {/* Dynamic SVG Meter Bars for Top-Selling Products */}
              <div className="space-y-4 pt-2">
                {products.slice(0, 5).map((p, idx) => {
                  const associatedVariants = variants.filter(v => v.productId === p.id);
                  const firstVariant = associatedVariants[0];
                  const stockLeft = firstVariant ? firstVariant.stockQuantity : 0;
                  const stockMax = 300;
                  const widthPercent = Math.min(100, Math.max(10, (stockLeft / stockMax) * 100));

                  return (
                    <div key={p.id} className="space-y-1 text-xs">
                      <div className="flex justify-between text-slate-600 font-medium">
                        <span>{p.name} ({firstVariant?.name || 'Standard'})</span>
                        <span className="font-mono text-slate-400">Stock Left: {stockLeft}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            stockLeft <= (firstVariant?.lowStockThreshold || 5) 
                              ? 'bg-gradient-to-r from-red-500 to-red-600' 
                              : 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                          }`}
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Low Stock Alerts Column */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 text-red-700">
                <AlertTriangle className="w-4 h-4" />
                <span>Critical Stock Alerts</span>
              </h3>
              
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {lowStockVariants.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-400">
                    🎉 All products have safe stock counts!
                  </div>
                ) : (
                  lowStockVariants.map((v) => {
                    const prodName = products.find(p => p.id === v.productId)?.name || 'Product';
                    return (
                      <div key={v.id} className="bg-red-50 border border-red-100 rounded-lg p-2.5 flex justify-between items-center text-xs text-red-950">
                        <div>
                          <span className="font-bold">{prodName}</span>
                          <span className="text-[10px] block text-slate-500">SKU: {v.sku} ({v.name})</span>
                        </div>
                        <span className="font-bold bg-red-100 px-2 py-0.5 rounded text-[10px]">
                          Left: {v.stockQuantity}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. MANAGE CATEGORIES */}
      {currentTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 h-fit">
            <h3 className="font-bold text-slate-800 text-sm">
              {activeEditCatId ? '✏️ Edit Category' : '➕ Add New Category'}
            </h3>
            
            <form onSubmit={handleAddCategorySubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Category Title</label>
                <input 
                  type="text" 
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Lentils & Grains"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Lucide Icon Name</label>
                <input 
                  type="text" 
                  required
                  value={catIcon}
                  onChange={(e) => setCatIcon(e.target.value)}
                  placeholder="e.g. Apple, Wheat, Egg, Beef"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Unsplash Thumbnail URL</label>
                <input 
                  type="text" 
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer"
              >
                {activeEditCatId ? 'Save Changes' : 'Create Category'}
              </button>
            </form>
          </div>

          {/* List Table */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Existing Categories Catalog</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-100">
                    <th className="p-3">Thumbnail</th>
                    <th className="p-3">Category ID / Title</th>
                    <th className="p-3">Slug (Internal)</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-slate-50/50">
                      <td className="p-3">
                        <img src={cat.imageUrl} alt={cat.name} className="w-10 h-10 object-cover rounded-lg bg-slate-50 border border-slate-100" referrerPolicy="no-referrer" />
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        {cat.name}
                        <span className="block font-mono text-[9px] text-slate-400 mt-0.5">{cat.id}</span>
                      </td>
                      <td className="p-3 font-mono text-slate-500 text-[11px]">{cat.slug}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setActiveEditCatId(cat.id);
                              setCatName(cat.name);
                              setCatIcon(cat.iconName);
                              setCatImage(cat.imageUrl);
                            }}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Delete category? Associated products will remain but lose category mapping.')) {
                                deleteCategory(cat.id);
                              }
                            }}
                            className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. MANAGE PRODUCTS & STOCK */}
      {currentTab === 'products' && (
        <div className="space-y-8">
          {/* Main Controls row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* PRODUCT CRUD */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">
                {activeEditProdId ? '✏️ Edit Main Product' : '➕ Create Main Product'}
              </h3>
              <form onSubmit={handleAddProductSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Select Category</label>
                    <select
                      value={prodCatId}
                      onChange={(e) => setProdCatId(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    >
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Product Title</label>
                    <input 
                      type="text" 
                      required
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      placeholder="e.g. National Chili Powder"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Image Thumbnail (Unsplash/Direct link)</label>
                    <input 
                      type="text" 
                      value={prodImg}
                      onChange={(e) => setProdImg(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/..."
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono"
                    />
                  </div>
                  <div className="flex items-center pt-5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={prodActive}
                        onChange={(e) => setProdActive(e.target.checked)}
                        className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                      />
                      <span className="font-bold text-slate-700">Set Active on Website</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Description</label>
                  <textarea 
                    rows={2}
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    placeholder="Provide details, ingredients, nutritional values..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer"
                >
                  {activeEditProdId ? 'Save Main Product' : 'Create Main Product'}
                </button>
              </form>
            </div>

            {/* PRODUCT VARIANTS & STOCK DEFINITION (THE MOST IMPORTANT THING!) */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">
                {activeEditVarId ? '✏️ Edit Variant Specifications' : '🧬 Define Variant Spec & stock'}
              </h3>
              
              <form onSubmit={handleAddVariantSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Parent Product Link</label>
                    <select
                      value={varProdId}
                      onChange={(e) => setVarProdId(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-bold"
                    >
                      {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Variant Name (Pack Label)</label>
                    <input 
                      type="text" 
                      required
                      value={varName}
                      onChange={(e) => setVarName(e.target.value)}
                      placeholder="e.g. 5 Kg Family Pack, 500 Grams"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Price (PKR)</label>
                    <input 
                      type="number" 
                      required
                      value={varPrice}
                      onChange={(e) => setVarPrice(Number(e.target.value))}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Compare-At (Original)</label>
                    <input 
                      type="number" 
                      value={varComparePrice || ''}
                      onChange={(e) => setVarComparePrice(e.target.value ? Number(e.target.value) : undefined)}
                      placeholder="Optional"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">SKU identifier</label>
                    <input 
                      type="text" 
                      required
                      value={varSku}
                      onChange={(e) => setVarSku(e.target.value)}
                      placeholder="e.g. GRO-ATTA-5K"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Unit</label>
                    <select
                      value={varUnit}
                      onChange={(e) => setVarUnit(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    >
                      <option value="Kg">Kg</option>
                      <option value="Gram">Gram</option>
                      <option value="Litre">Litre</option>
                      <option value="Piece">Piece</option>
                      <option value="Pack">Pack</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Size Metric</label>
                    <input 
                      type="text" 
                      required
                      value={varSize}
                      onChange={(e) => setVarSize(e.target.value)}
                      placeholder="e.g. 5, 250, 1.5"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Stock Qty</label>
                    <input 
                      type="number" 
                      required
                      value={varStock}
                      onChange={(e) => setVarStock(Number(e.target.value))}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Low-Stock Alert</label>
                    <input 
                      type="number" 
                      required
                      value={varThreshold}
                      onChange={(e) => setVarThreshold(Number(e.target.value))}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer"
                >
                  {activeEditVarId ? 'Save Variant Spec' : 'Add Product Variant & Link'}
                </button>
              </form>
            </div>

          </div>

          {/* MASTER CATALOG AND STOCK TABLE */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-800 text-sm">Product Inventory & Variant Matrix</h3>
              <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded font-mono">
                Total Variants: {variants.length} linked to {products.length} products
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-100">
                    <th className="p-3">Product Name</th>
                    <th className="p-3">Variant Specification</th>
                    <th className="p-3 font-mono">SKU ID</th>
                    <th className="p-3">Price PKR</th>
                    <th className="p-3">Stock Count</th>
                    <th className="p-3">Threshold</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {variants.map((v) => {
                    const prod = products.find(p => p.id === v.productId);
                    if (!prod) return null;

                    const isLow = v.stockQuantity <= v.lowStockThreshold;

                    return (
                      <tr key={v.id} className={`hover:bg-slate-50/50 ${isLow ? 'bg-red-50/20' : ''}`}>
                        <td className="p-3 font-bold text-slate-800">
                          {prod.name}
                          <span className="block font-normal text-[9px] text-slate-400 mt-0.5">{prod.id}</span>
                        </td>
                        <td className="p-3">
                          <span className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-700 uppercase">
                            {v.name}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-[11px] text-slate-500">{v.sku}</td>
                        <td className="p-3 font-mono font-bold text-emerald-800">Rs. {v.price}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <input 
                              type="number" 
                              value={v.stockQuantity}
                              onChange={(e) => adjustStockQuantity(v.id, Number(e.target.value))}
                              className="w-16 border border-slate-200 rounded px-1 py-0.5 font-mono text-center text-slate-800"
                            />
                            {isLow && (
                              <span className="text-[8px] bg-red-100 text-red-800 px-1 py-0.2 rounded font-black uppercase">Low</span>
                            )}
                          </div>
                        </td>
                        <td className="p-3 font-mono text-slate-400">{v.lowStockThreshold}</td>
                        <td className="p-3 text-right">
                          <div className="flex justify-end gap-1">
                            <button
                              onClick={() => {
                                setActiveEditVarId(v.id);
                                setVarProdId(v.productId);
                                setVarName(v.name);
                                setVarPrice(v.price);
                                setVarComparePrice(v.compareAtPrice);
                                setVarUnit(v.unit);
                                setVarSize(v.sizeWeightVolume);
                                setVarSku(v.sku);
                                setVarStock(v.stockQuantity);
                                setVarThreshold(v.lowStockThreshold);
                              }}
                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                              title="Edit Variant"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setActiveEditProdId(prod.id);
                                setProdCatId(prod.categoryId);
                                setProdName(prod.name);
                                setProdDesc(prod.description);
                                setProdImg(prod.imageUrl);
                                setProdActive(prod.isActive);
                              }}
                              className="p-1 text-amber-600 hover:bg-amber-50 rounded cursor-pointer"
                              title="Edit Product Details"
                            >
                              <Package className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to delete this variant?')) {
                                  deleteVariant(v.id);
                                }
                              }}
                              className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                              title="Delete Variant"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. MANAGE ORDERS */}
      {currentTab === 'orders' && (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-sm">Customer Order Despatch Console</h3>
            <span className="text-xs bg-emerald-50 text-emerald-800 px-3 py-1 rounded font-bold uppercase">
              Live orders sync
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-100">
                  <th className="p-3">Order ID / Date</th>
                  <th className="p-3">Customer Details</th>
                  <th className="p-3">Ration Items ordered</th>
                  <th className="p-3">Total Invoice</th>
                  <th className="p-3">Payment Method</th>
                  <th className="p-3">Payment Status</th>
                  <th className="p-3">Order Despatch Status</th>
                  <th className="p-3 text-right">Cancel / Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.map((o) => {
                  const items = orderItems.filter(oi => oi.orderId === o.id);

                  return (
                    <tr key={o.id} className="hover:bg-slate-50/50">
                      <td className="p-3">
                        <span className="font-bold text-slate-800">#{o.id}</span>
                        <span className="block text-[9px] text-slate-400 mt-0.5">{new Date(o.createdAt).toLocaleString()}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold text-slate-800">{o.customerName}</span>
                        <span className="block text-[10px] text-slate-400">{o.customerPhone}</span>
                        <span className="block text-[10px] text-slate-400 italic max-w-xs truncate">{o.deliveryAddress}, {o.city}</span>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          {items.map((it) => (
                            <span key={it.id} className="block text-[10px] text-slate-600 leading-tight">
                              • {it.productName} ({it.variantName}) × {it.quantity}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 font-mono font-bold text-emerald-800">Rs. {o.totalAmount}</td>
                      <td className="p-3">
                        <span className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-[9px] uppercase font-bold text-slate-600">
                          {o.paymentMethod}
                        </span>
                      </td>
                      <td className="p-3 font-semibold">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          o.paymentStatus === 'Paid' 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : o.paymentStatus === 'Refunded'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {o.paymentStatus}
                        </span>
                      </td>
                      <td className="p-3">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="border border-slate-200 rounded px-2 py-1 text-[11px] font-bold text-slate-700 bg-white cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        {o.orderStatus !== 'Cancelled' ? (
                          <button
                            onClick={() => {
                              if (window.confirm('Force cancel this order? This automatically runs the stock restoration routine.')) {
                                updateOrderStatus(o.id, 'Cancelled');
                              }
                            }}
                            className="px-2 py-1 text-[10px] text-red-600 border border-red-200 rounded hover:bg-red-50 font-bold cursor-pointer"
                          >
                            Cancel & Restore
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-bold uppercase italic">Restored</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. MANAGE BANNERS */}
      {currentTab === 'banners' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 h-fit">
            <h3 className="font-bold text-slate-800 text-sm">
              {activeEditBannerId ? '✏️ Edit Banner' : '➕ Create Promo Banner'}
            </h3>
            
            <form onSubmit={handleAddBannerSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Banner Title</label>
                <input 
                  type="text" 
                  required
                  value={banTitle}
                  onChange={(e) => setBanTitle(e.target.value)}
                  placeholder="e.g. 15% OFF on Dairy Packs!"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Subtitle Description</label>
                <input 
                  type="text" 
                  value={banSubtitle}
                  onChange={(e) => setBanSubtitle(e.target.value)}
                  placeholder="e.g. Sourced daily from safe farms..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Cover Image URL (Direct Link)</label>
                <input 
                  type="text" 
                  required
                  value={banImg}
                  onChange={(e) => setBanImg(e.target.value)}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Link Category (Optional)</label>
                <select
                  value={banCatId}
                  onChange={(e) => setBanCatId(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                >
                  <option value="">-- No Category Linking --</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer"
              >
                {activeEditBannerId ? 'Save Banner' : 'Publish Banner'}
              </button>
            </form>
          </div>

          {/* List Table */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Homepage Promo Slider Rows</h3>
            
            <div className="grid grid-cols-1 gap-4">
              {banners.map((ban) => (
                <div key={ban.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="flex gap-3 items-center">
                    <img src={ban.imageUrl} alt={ban.title} className="w-24 h-14 object-cover rounded-lg bg-slate-200" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs">{ban.title}</h4>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{ban.subtitle}</p>
                      <span className="text-[9px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-bold uppercase mt-1 inline-block">
                        Status: {ban.isActive ? 'Active' : 'Draft'}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setActiveEditBannerId(ban.id);
                        setBanTitle(ban.title);
                        setBanSubtitle(ban.subtitle || '');
                        setBanImg(ban.imageUrl);
                        setBanCatId(ban.linkCategoryId || '');
                      }}
                      className="p-1.5 text-emerald-600 hover:bg-white rounded border border-slate-200 cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Delete Banner?')) {
                          deleteBanner(ban.id);
                        }
                      }}
                      className="p-1.5 text-red-500 hover:bg-white rounded border border-slate-200 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. MANAGE DELIVERY AREAS */}
      {currentTab === 'delivery' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 h-fit">
            <h3 className="font-bold text-slate-800 text-sm">
              {activeEditAreaId ? '✏️ Edit Delivery Zone' : '➕ Config Delivery Zone'}
            </h3>
            
            <form onSubmit={handleAddAreaSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">City</label>
                  <select
                    value={areaCity}
                    onChange={(e) => setAreaCity(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                  >
                    <option value="Karachi">Karachi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Islamabad">Islamabad</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Zone Area Name</label>
                  <input 
                    type="text" 
                    required
                    value={areaName}
                    onChange={(e) => setAreaName(e.target.value)}
                    placeholder="e.g. Clifton Block 5-9"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Fee (PKR)</label>
                  <input 
                    type="number" 
                    required
                    value={areaFee}
                    onChange={(e) => setAreaFee(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Estimated Dispatch Time</label>
                  <input 
                    type="text" 
                    required
                    value={areaTime}
                    onChange={(e) => setAreaTime(e.target.value)}
                    placeholder="e.g. 1-2 hours"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-700"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer"
              >
                {activeEditAreaId ? 'Save Zone' : 'Publish Delivery Zone'}
              </button>
            </form>
          </div>

          {/* List Table */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Pakistan Shipping Matrices</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-100">
                    <th className="p-3">Pakistan City</th>
                    <th className="p-3">Specific Delivery Area Zone</th>
                    <th className="p-3 font-mono">Invoice Fee</th>
                    <th className="p-3">Turnaround Estimate</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {deliveryAreas.map((da) => (
                    <tr key={da.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-bold text-slate-800">{da.city}</td>
                      <td className="p-3 font-semibold text-slate-700">{da.areaName}</td>
                      <td className="p-3 font-mono font-bold text-emerald-800">Rs. {da.deliveryFee}</td>
                      <td className="p-3 text-slate-500 font-medium">{da.estimatedTime}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setActiveEditAreaId(da.id);
                              setAreaCity(da.city);
                              setAreaName(da.areaName);
                              setAreaFee(da.deliveryFee);
                              setAreaTime(da.estimatedTime);
                            }}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Delete zone?')) {
                                deleteDeliveryArea(da.id);
                              }
                            }}
                            className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 7. CUSTOMERS LIST */}
      {currentTab === 'customers' && (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-800 text-sm">Pakistan Customer Database</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-100">
                  <th className="p-3">Customer ID / Name</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Phone number</th>
                  <th className="p-3">Regional Zone</th>
                  <th className="p-3">Order Volumes</th>
                  <th className="p-3">Shipping Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {userProfiles.map((user) => {
                  const custOrdersCount = orders.filter(o => o.userId === user.id).length;
                  const zone = deliveryAreas.find(da => da.id === user.areaId)?.areaName || 'Unspecified';

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/50">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-emerald-50 text-emerald-700 font-bold rounded-full flex items-center justify-center text-[10px]">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block">
                              {user.name} {user.isAdmin && <span className="text-[9px] bg-slate-900 text-white px-1 py-0.2 rounded font-black uppercase">Admin</span>}
                            </span>
                            <span className="block font-mono text-[9px] text-slate-400 mt-0.5">{user.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 font-medium text-slate-600">{user.email}</td>
                      <td className="p-3 font-mono text-slate-500">{user.phone}</td>
                      <td className="p-3 font-semibold text-slate-700">{user.city} - {zone}</td>
                      <td className="p-3 font-bold text-emerald-800 font-mono">{custOrdersCount} Orders</td>
                      <td className="p-3 text-slate-400 italic max-w-xs truncate">{user.address}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
