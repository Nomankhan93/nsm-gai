/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart2, Folder, Package, ShoppingBag, Image, Map, Users, AlertTriangle, ChevronRight, LogOut
} from 'lucide-react';
import { useSuperMarketStore } from '../store';

interface AdminSidebarProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  onExitAdmin: () => void;
}

export default function AdminSidebar({ currentTab, onChangeTab, onExitAdmin }: AdminSidebarProps) {
  const { variants, orders } = useSuperMarketStore();

  // Compute live counts
  const lowStockCount = variants.filter(v => v.stockQuantity <= v.lowStockThreshold).length;
  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'Pending').length;

  const menuItems = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: BarChart2 },
    { id: 'categories', label: 'Manage Categories', icon: Folder },
    { id: 'products', label: 'Products & Stock', icon: Package, badge: lowStockCount > 0 ? `${lowStockCount} Alert` : undefined, badgeColor: 'bg-red-50 text-red-700 border-red-100' },
    { id: 'orders', label: 'Manage Orders', icon: ShoppingBag, badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} New` : undefined, badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-100 font-black' },
    { id: 'banners', label: 'Manage Banners', icon: Image },
    { id: 'delivery', label: 'Delivery Areas', icon: Map },
    { id: 'customers', label: 'Customer List', icon: Users },
  ];

  return (
    <aside className="w-full md:w-64 bg-white text-slate-800 rounded-xl flex flex-col justify-between p-4 border border-slate-200 shadow-xs" id="admin-sidebar">
      <div>
        {/* Header Title */}
        <div className="px-2 py-3 border-b border-slate-100 mb-4 text-left">
          <span className="text-[9px] uppercase font-black tracking-widest text-emerald-600">Control Panel</span>
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 mt-0.5">
            System Admin
          </h2>
          <p className="text-slate-400 text-[10px]">Noman Super Market PK</p>
        </div>

        {/* Menu Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600 pl-1.5' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <span className={`text-[8px] font-extrabold px-1 rounded border ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                ) : (
                  <ChevronRight className={`w-3 h-3 text-slate-300 transition-transform ${isActive ? 'rotate-90 text-emerald-600' : ''}`} />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Exit Button */}
      <div className="mt-6 pt-3 border-t border-slate-100">
        <button
          onClick={onExitAdmin}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-extrabold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0 text-red-400" />
          <span>Exit Admin Mode</span>
        </button>
      </div>
    </aside>
  );
}
