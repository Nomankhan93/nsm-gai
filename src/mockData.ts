/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product, ProductVariant, DeliveryArea, Banner, UserProfile, Notification } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Fruits & Vegetables',
    slug: 'fruits-vegetables',
    iconName: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-ee5633619141?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-2',
    name: 'Grocery & Staples',
    slug: 'grocery-staples',
    iconName: 'Wheat',
    imageUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-3',
    name: 'Dairy, Bread & Eggs',
    slug: 'dairy-bread-eggs',
    iconName: 'Egg',
    imageUrl: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-4',
    name: 'Beverages',
    slug: 'beverages',
    iconName: 'CupSoda',
    imageUrl: 'https://images.unsplash.com/photo-1548694906-e629d611dad5?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-5',
    name: 'Snacks & Sweets',
    slug: 'snacks-sweets',
    iconName: 'Cookie',
    imageUrl: 'https://images.unsplash.com/photo-1599490659213-e2b9527bb087?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-6',
    name: 'Personal Care',
    slug: 'personal-care',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-7',
    name: 'Household Needs',
    slug: 'household-needs',
    iconName: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cat-8',
    name: 'Meat & Poultry',
    slug: 'meat-poultry',
    iconName: 'Beef',
    imageUrl: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=200'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Fruits & Vegetables
  {
    id: 'p-1',
    categoryId: 'cat-1',
    name: 'Fresh Farm Potatoes (Aloo)',
    description: 'High quality premium potatoes sourced directly from the fields of Punjab. Perfect for daily cooking, fries, and curries.',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-2',
    categoryId: 'cat-1',
    name: 'Red Tomatoes (Tamatar)',
    description: 'Juicy, farm-fresh red tomatoes. Free from harmful pesticides, carefully handpicked for perfect ripeness.',
    imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-3',
    categoryId: 'cat-1',
    name: 'Fresh Yellow Bananas (Kela)',
    description: 'Sweet and nutritious local Sindh bananas. High in potassium and energy.',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=400',
    isFeatured: false,
    isActive: true
  },
  
  // Grocery & Staples
  {
    id: 'p-4',
    categoryId: 'cat-2',
    name: 'Premium Chakki Atta (Wheat Flour)',
    description: '100% pure whole wheat chakki flour. Rich in fiber, making soft, healthy, and nutritious rotis.',
    imageUrl: 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-5',
    categoryId: 'cat-2',
    name: 'Super Kernel Basmati Rice (Chawal)',
    description: 'Extra-long grain basmati rice with exquisite aroma and taste. Aged to perfection for beautiful biryani and pulao.',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-6',
    categoryId: 'cat-2',
    name: 'Premium Banaspati Ghee',
    description: 'Traditional aromatic Banaspati Ghee enriched with Vitamins A & D. Perfect for rich South Asian cooking.',
    imageUrl: 'https://images.unsplash.com/photo-1627485264133-1127d4464b58?auto=format&fit=crop&q=80&w=400',
    isFeatured: false,
    isActive: true
  },

  // Dairy, Bread & Eggs
  {
    id: 'p-7',
    categoryId: 'cat-3',
    name: 'Fresh Farm Eggs (Anday)',
    description: 'Farm-fresh, clean, and nutritious white eggs. High in protein, perfect for breakfast.',
    imageUrl: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-8',
    categoryId: 'cat-3',
    name: 'Olpers UHT Milk',
    description: 'Premium homogenized UHT milk, packed with nutrients for the whole family.',
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },

  // Beverages
  {
    id: 'p-9',
    categoryId: 'cat-4',
    name: 'Tapal Danedar Black Tea',
    description: 'Pakistan’s favorite strong tea blend, made from finest high-grown Kenyan leaf for a rich golden color and robust cup.',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p-10',
    categoryId: 'cat-4',
    name: 'Coca Cola',
    description: 'Refreshing carbonated soft drink. Best served ice cold.',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400',
    isFeatured: false,
    isActive: true
  },

  // Snacks & Sweets
  {
    id: 'p-11',
    categoryId: 'cat-5',
    name: 'Lay’s Potato Chips Masala',
    description: 'Crisp and crunchy potato chips seasoned with spicy and authentic Pakistani masala flavor.',
    imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=400',
    isFeatured: false,
    isActive: true
  },

  // Meat & Poultry
  {
    id: 'p-12',
    categoryId: 'cat-8',
    name: 'Fresh Chicken Boneless Breast',
    description: 'Hygienically processed, freshly cut skinless chicken breast. Sourced from certified halal poultry.',
    imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=400',
    isFeatured: true,
    isActive: true
  }
];

export const INITIAL_VARIANTS: ProductVariant[] = [
  // Farm Potatoes
  {
    id: 'v-1',
    productId: 'p-1',
    name: '1 Kg Bag',
    price: 95,
    compareAtPrice: 110,
    unit: 'Kg',
    sizeWeightVolume: '1',
    sku: 'VEG-POTATO-1K',
    stockQuantity: 120,
    lowStockThreshold: 15,
    isActive: true
  },
  {
    id: 'v-2',
    productId: 'p-1',
    name: '5 Kg Saver Pack',
    price: 430,
    compareAtPrice: 500,
    unit: 'Kg',
    sizeWeightVolume: '5',
    sku: 'VEG-POTATO-5K',
    stockQuantity: 45,
    lowStockThreshold: 10,
    isActive: true
  },

  // Red Tomatoes
  {
    id: 'v-3',
    productId: 'p-2',
    name: '500 Grams',
    price: 85,
    compareAtPrice: 95,
    unit: 'Gram',
    sizeWeightVolume: '500',
    sku: 'VEG-TOMATO-500G',
    stockQuantity: 15, // Test low stock
    lowStockThreshold: 20,
    isActive: true
  },
  {
    id: 'v-4',
    productId: 'p-2',
    name: '1 Kg Pack',
    price: 160,
    compareAtPrice: 180,
    unit: 'Kg',
    sizeWeightVolume: '1',
    sku: 'VEG-TOMATO-1K',
    stockQuantity: 8, // Test critical low stock
    lowStockThreshold: 15,
    isActive: true
  },

  // Bananas
  {
    id: 'v-5',
    productId: 'p-3',
    name: '1 Dozen (12 Pcs)',
    price: 180,
    compareAtPrice: 200,
    unit: 'Piece',
    sizeWeightVolume: '12',
    sku: 'FRU-BANANA-1D',
    stockQuantity: 60,
    lowStockThreshold: 10,
    isActive: true
  },

  // Chakki Atta
  {
    id: 'v-6',
    productId: 'p-4',
    name: '5 Kg Bag',
    price: 640,
    compareAtPrice: 700,
    unit: 'Kg',
    sizeWeightVolume: '5',
    sku: 'GRO-ATTA-5K',
    stockQuantity: 40,
    lowStockThreshold: 8,
    isActive: true
  },
  {
    id: 'v-7',
    productId: 'p-4',
    name: '10 Kg Family Pack',
    price: 1250,
    compareAtPrice: 1350,
    unit: 'Kg',
    sizeWeightVolume: '10',
    sku: 'GRO-ATTA-10K',
    stockQuantity: 3, // Very low stock
    lowStockThreshold: 5,
    isActive: true
  },

  // Basmati Rice
  {
    id: 'v-8',
    productId: 'p-5',
    name: '1 Kg Polybag',
    price: 360,
    compareAtPrice: 380,
    unit: 'Kg',
    sizeWeightVolume: '1',
    sku: 'GRO-RICE-1K',
    stockQuantity: 85,
    lowStockThreshold: 10,
    isActive: true
  },
  {
    id: 'v-9',
    productId: 'p-5',
    name: '5 Kg Master Sack',
    price: 1720,
    compareAtPrice: 1850,
    unit: 'Kg',
    sizeWeightVolume: '5',
    sku: 'GRO-RICE-5K',
    stockQuantity: 25,
    lowStockThreshold: 5,
    isActive: true
  },

  // Ghee
  {
    id: 'v-10',
    productId: 'p-6',
    name: '1 Litre Pouch',
    price: 520,
    compareAtPrice: 550,
    unit: 'Litre',
    sizeWeightVolume: '1',
    sku: 'GRO-GHEE-1L',
    stockQuantity: 50,
    lowStockThreshold: 10,
    isActive: true
  },
  {
    id: 'v-11',
    productId: 'p-6',
    name: '5 Litre Tin',
    price: 2550,
    compareAtPrice: 2700,
    unit: 'Litre',
    sizeWeightVolume: '5',
    sku: 'GRO-GHEE-5L',
    stockQuantity: 18,
    lowStockThreshold: 3,
    isActive: true
  },

  // Eggs
  {
    id: 'v-12',
    productId: 'p-7',
    name: 'Half Dozen (6 Eggs)',
    price: 170,
    compareAtPrice: 180,
    unit: 'Piece',
    sizeWeightVolume: '6',
    sku: 'DAI-EGGS-6',
    stockQuantity: 100,
    lowStockThreshold: 20,
    isActive: true
  },
  {
    id: 'v-13',
    productId: 'p-7',
    name: '1 Dozen (12 Eggs)',
    price: 330,
    compareAtPrice: 350,
    unit: 'Piece',
    sizeWeightVolume: '12',
    sku: 'DAI-EGGS-12',
    stockQuantity: 80,
    lowStockThreshold: 15,
    isActive: true
  },

  // Olpers Milk
  {
    id: 'v-14',
    productId: 'p-8',
    name: '250 ml Tetrapack',
    price: 90,
    compareAtPrice: 95,
    unit: 'Litre',
    sizeWeightVolume: '0.25',
    sku: 'DAI-MILK-250',
    stockQuantity: 300,
    lowStockThreshold: 50,
    isActive: true
  },
  {
    id: 'v-15',
    productId: 'p-8',
    name: '1 Litre Family Pack',
    price: 290,
    compareAtPrice: 310,
    unit: 'Litre',
    sizeWeightVolume: '1',
    sku: 'DAI-MILK-1L',
    stockQuantity: 140,
    lowStockThreshold: 25,
    isActive: true
  },

  // Tapal Tea
  {
    id: 'v-16',
    productId: 'p-9',
    name: '190 Grams Pack',
    price: 340,
    compareAtPrice: 370,
    unit: 'Gram',
    sizeWeightVolume: '190',
    sku: 'BEV-TEA-190G',
    stockQuantity: 65,
    lowStockThreshold: 10,
    isActive: true
  },
  {
    id: 'v-17',
    productId: 'p-9',
    name: '450 Grams Family Pack',
    price: 790,
    compareAtPrice: 850,
    unit: 'Gram',
    sizeWeightVolume: '450',
    sku: 'BEV-TEA-450G',
    stockQuantity: 38,
    lowStockThreshold: 8,
    isActive: true
  },

  // Coca Cola
  {
    id: 'v-18',
    productId: 'p-10',
    name: '500 ml Bottle',
    price: 90,
    unit: 'Litre',
    sizeWeightVolume: '0.5',
    sku: 'BEV-COKE-500',
    stockQuantity: 120,
    lowStockThreshold: 20,
    isActive: true
  },
  {
    id: 'v-19',
    productId: 'p-10',
    name: '1.5 Litre Bottle',
    price: 180,
    compareAtPrice: 190,
    unit: 'Litre',
    sizeWeightVolume: '1.5',
    sku: 'BEV-COKE-1.5L',
    stockQuantity: 95,
    lowStockThreshold: 15,
    isActive: true
  },

  // Lays Chips
  {
    id: 'v-20',
    productId: 'p-11',
    name: 'Rs. 50 Snack Size',
    price: 50,
    unit: 'Gram',
    sizeWeightVolume: '22',
    sku: 'SNA-LAYS-MED',
    stockQuantity: 200,
    lowStockThreshold: 30,
    isActive: true
  },
  {
    id: 'v-21',
    productId: 'p-11',
    name: 'Rs. 100 Party Size',
    price: 100,
    unit: 'Gram',
    sizeWeightVolume: '50',
    sku: 'SNA-LAYS-LRG',
    stockQuantity: 150,
    lowStockThreshold: 20,
    isActive: true
  },

  // Chicken breast boneless
  {
    id: 'v-22',
    productId: 'p-12',
    name: '500 Grams Pack',
    price: 490,
    compareAtPrice: 530,
    unit: 'Gram',
    sizeWeightVolume: '500',
    sku: 'MEA-CHICK-500G',
    stockQuantity: 35,
    lowStockThreshold: 10,
    isActive: true
  },
  {
    id: 'v-23',
    productId: 'p-12',
    name: '1 Kg Economy Pack',
    price: 950,
    compareAtPrice: 1050,
    unit: 'Kg',
    sizeWeightVolume: '1',
    sku: 'MEA-CHICK-1K',
    stockQuantity: 20,
    lowStockThreshold: 5,
    isActive: true
  }
];

export const INITIAL_DELIVERY_AREAS: DeliveryArea[] = [
  // Karachi
  { id: 'area-1', city: 'Karachi', areaName: 'DHA Phase 1-8', deliveryFee: 150, estimatedTime: '1-2 hours' },
  { id: 'area-2', city: 'Karachi', areaName: 'Clifton', deliveryFee: 150, estimatedTime: '1-2 hours' },
  { id: 'area-3', city: 'Karachi', areaName: 'Gulshan-e-Iqbal', deliveryFee: 100, estimatedTime: '2-3 hours' },
  { id: 'area-4', city: 'Karachi', areaName: 'North Nazimabad', deliveryFee: 120, estimatedTime: '2-4 hours' },
  { id: 'area-5', city: 'Karachi', areaName: 'PECHS / Saddar', deliveryFee: 100, estimatedTime: '1-3 hours' },
  { id: 'area-6', city: 'Karachi', areaName: 'Federal B Area', deliveryFee: 120, estimatedTime: '2-4 hours' },
  
  // Lahore
  { id: 'area-7', city: 'Lahore', areaName: 'Gulberg', deliveryFee: 120, estimatedTime: '1-2 hours' },
  { id: 'area-8', city: 'Lahore', areaName: 'DHA Phase 1-6', deliveryFee: 180, estimatedTime: '1-3 hours' },
  { id: 'area-9', city: 'Lahore', areaName: 'Model Town', deliveryFee: 100, estimatedTime: '2-3 hours' },
  { id: 'area-10', city: 'Lahore', areaName: 'Johar Town', deliveryFee: 150, estimatedTime: '2-4 hours' },
  { id: 'area-11', city: 'Lahore', areaName: 'Cantt', deliveryFee: 150, estimatedTime: '1-3 hours' },

  // Islamabad
  { id: 'area-12', city: 'Islamabad', areaName: 'F-6 / F-7', deliveryFee: 150, estimatedTime: '1-2 hours' },
  { id: 'area-13', city: 'Islamabad', areaName: 'G-11 / G-10', deliveryFee: 120, estimatedTime: '2-3 hours' },
  { id: 'area-14', city: 'Islamabad', areaName: 'I-8 / I-9', deliveryFee: 100, estimatedTime: '2-3 hours' },
  { id: 'area-15', city: 'Islamabad', areaName: 'Bahria Town Phase 1-9', deliveryFee: 250, estimatedTime: 'Same Day (3-5 hours)' },
  { id: 'area-16', city: 'Islamabad', areaName: 'DHA Phase 1-2', deliveryFee: 250, estimatedTime: 'Same Day (3-5 hours)' }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'b-1',
    title: 'Free Delivery Weekend!',
    subtitle: 'Order above Rs. 2,000 and get free delivery anywhere in Karachi, Lahore, and Islamabad.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200&h=400',
    isActive: true
  },
  {
    id: 'b-2',
    title: 'Fresh Sabzi & Phal Daily',
    subtitle: 'Directly from farm to your kitchen table. Hand-picked, premium hygiene quality guaranteed.',
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-ee5633619141?auto=format&fit=crop&q=80&w=1200&h=400',
    linkCategoryId: 'cat-1',
    isActive: true
  },
  {
    id: 'b-3',
    title: 'Monthly Ration Discount',
    subtitle: 'Save up to 15% on Flour (Atta), Rice, Ghee, and Lentils bundles. Beat inflation!',
    imageUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=1200&h=400',
    linkCategoryId: 'cat-2',
    isActive: true
  }
];

export const DEFAULT_USER: UserProfile = {
  id: 'u-1',
  name: 'Noman Khan',
  email: 'nomankhan20322@gmail.com',
  phone: '03001234567',
  city: 'Karachi',
  areaId: 'area-1',
  address: 'Apartment 4B, Clifton View, Clifton Block 5',
  isAdmin: false
};

export const DEFAULT_ADMIN: UserProfile = {
  id: 'u-admin',
  name: 'Noman Admin',
  email: 'admin@nomansupermarket.com',
  phone: '03217654321',
  city: 'Karachi',
  areaId: 'area-5',
  address: 'Noman Super Market HQ, Main Saddar Road, Karachi',
  isAdmin: true
};

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n-1',
    userId: 'all',
    title: 'Welcome to Noman Super Market!',
    message: 'Enjoy premium grocery delivery with area-based delivery rates. Use cash on delivery, Easypaisa, or JazzCash!',
    type: 'system',
    isRead: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'n-2',
    userId: 'all',
    title: 'Special Discount on Fresh Tomatoes',
    message: 'Tomatoes price slashed! Now buy 1 Kg for only Rs. 160!',
    type: 'promo',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];
