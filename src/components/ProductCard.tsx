/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, ShoppingCart, AlertTriangle, Check } from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { useSuperMarketStore } from '../store';

interface ProductCardProps {
  key?: string;
  product: Product;
  onViewDetails: (productId: string) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { variants, wishlist, toggleWishlist, addToCart } = useSuperMarketStore();
  
  // Find all variants for this product
  const productVariants = variants.filter(v => v.productId === product.id && v.isActive);
  
  // Default to first active variant
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    productVariants.length > 0 ? productVariants[0].id : ''
  );

  const selectedVariant = productVariants.find(v => v.id === selectedVariantId);
  const isWishlisted = wishlist.includes(product.id);

  // Success indicator state
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (productVariants.length === 0) {
    return null; // Don't render products with no active variants
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedVariantId) return;
    
    setErrorMessage('');
    const result = addToCart(product.id, selectedVariantId, 1);
    
    if (result.success) {
      setAddedSuccess(true);
      setTimeout(() => setAddedSuccess(false), 1500);
    } else {
      setErrorMessage(result.message);
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  // Calculate discount percentage
  let discountPercentage = 0;
  if (selectedVariant?.compareAtPrice && selectedVariant.compareAtPrice > selectedVariant.price) {
    discountPercentage = Math.round(
      ((selectedVariant.compareAtPrice - selectedVariant.price) / selectedVariant.compareAtPrice) * 100
    );
  }

  const isLowStock = selectedVariant 
    ? selectedVariant.stockQuantity <= selectedVariant.lowStockThreshold 
    : false;

  const isOutOfStock = selectedVariant 
    ? selectedVariant.stockQuantity <= 0 
    : true;

  return (
    <div 
      onClick={() => onViewDetails(product.id)}
      className="bg-white rounded-xl border border-slate-100 hover:border-emerald-200 hover:shadow-md hover:shadow-emerald-50/30 transition-all duration-300 overflow-hidden flex flex-col justify-between h-full relative group cursor-pointer p-3 shadow-xs"
      id={`product-card-${product.id}`}
    >
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md z-10 uppercase tracking-wider">
          {discountPercentage}% OFF
        </span>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className={`absolute top-2 right-2 p-1.5 rounded-full shadow-xs bg-white/95 hover:bg-white transition-all z-10 cursor-pointer border border-slate-100 ${
          isWishlisted ? 'text-red-500 scale-105' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
      </button>

      {/* Product Image */}
      <div className="w-full h-32 bg-slate-50 rounded-lg flex items-center justify-center overflow-hidden relative border border-slate-100/50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center text-white font-extrabold text-[10px] uppercase tracking-wider">
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow justify-between mt-2 pt-1">
        <div>
          {/* Category Tag */}
          <span className="text-[8px] text-slate-400 uppercase font-extrabold tracking-widest block">
            STAPLE SELECTION
          </span>
          {/* Product Name */}
          <h3 className="font-sans font-bold text-slate-800 text-xs sm:text-sm group-hover:text-emerald-700 transition-colors line-clamp-2 leading-tight mt-0.5 h-9">
            {product.name}
          </h3>

          {/* Inline Variant Selection */}
          <div className="my-1.5" onClick={(e) => e.stopPropagation()}>
            <select
              value={selectedVariantId}
              onChange={(e) => {
                setSelectedVariantId(e.target.value);
                setErrorMessage('');
              }}
              className="w-full text-[10px] bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {productVariants.map(v => (
                <option key={v.id} value={v.id}>
                  {v.name} {v.stockQuantity <= 0 ? '(Out)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          {/* Price & Unit Details */}
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="font-sans font-black text-emerald-600 text-sm sm:text-base">
              PKR {selectedVariant?.price}
            </span>
            {selectedVariant?.compareAtPrice && selectedVariant.compareAtPrice > selectedVariant.price && (
              <span className="text-[10px] text-slate-400 line-through">
                Rs. {selectedVariant.compareAtPrice}
              </span>
            )}
          </div>

          {selectedVariant && (
            <div className="text-[9px] text-slate-400 mt-0.5 flex justify-between items-center">
              <span className="font-mono">SKU: {selectedVariant.sku}</span>
              <span className="font-bold text-slate-500">
                {selectedVariant.sizeWeightVolume} {selectedVariant.unit}
              </span>
            </div>
          )}

          {/* Stock Notification */}
          {selectedVariant && !isOutOfStock && isLowStock && (
            <div className="mt-1 flex items-center gap-1 text-[8px] text-amber-700 font-bold bg-amber-50 px-1 py-0.5 rounded border border-amber-100 animate-pulse">
              <span>Only {selectedVariant.stockQuantity} items left!</span>
            </div>
          )}

          {/* Error Message Display */}
          {errorMessage && (
            <div className="mt-1 text-[8px] text-red-600 font-bold bg-red-50 p-1 rounded border border-red-100">
              {errorMessage}
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full mt-2 py-1.5 px-3 rounded-lg font-black text-[11px] transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
              isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                : addedSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-[1.01] active:scale-95 shadow-xs'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added!</span>
              </>
            ) : isOutOfStock ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
