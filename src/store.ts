/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  Category, Product, ProductVariant, CartItem, DeliveryArea, 
  Order, OrderItem, Banner, UserProfile, Notification, OrderStatus, PaymentMethod
} from './types';
import { 
  INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_VARIANTS, 
  INITIAL_DELIVERY_AREAS, INITIAL_BANNERS, DEFAULT_USER, DEFAULT_ADMIN, INITIAL_NOTIFICATIONS 
} from './mockData';

interface SuperMarketState {
  // Authentication & Profile
  currentUser: UserProfile | null;
  userProfiles: UserProfile[];
  
  // Catalog & Configurations
  categories: Category[];
  products: Product[];
  variants: ProductVariant[];
  deliveryAreas: DeliveryArea[];
  banners: Banner[];
  
  // Transactions & Interactions
  cart: CartItem[];
  wishlist: string[]; // productIds
  orders: Order[];
  orderItems: OrderItem[];
  notifications: Notification[];

  // Auth Actions
  setCurrentUser: (user: UserProfile | null) => void;
  login: (email: string, phone: string) => { success: boolean; message: string; user?: UserProfile };
  signup: (name: string, email: string, phone: string, city: string, areaId: string, address: string) => { success: boolean; message: string; user?: UserProfile };
  updateProfile: (profile: Partial<UserProfile>) => void;
  
  // Cart Actions
  addToCart: (productId: string, variantId: string, quantity: number) => { success: boolean; message: string };
  removeFromCart: (variantId: string) => void;
  updateCartQuantity: (variantId: string, quantity: number) => { success: boolean; message: string };
  clearCart: () => void;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;

  // Checkout & Order Placement
  placeOrder: (
    customerName: string, 
    customerPhone: string, 
    customerEmail: string, 
    deliveryAddress: string, 
    city: string, 
    areaId: string, 
    paymentMethod: PaymentMethod,
    notes?: string
  ) => { success: boolean; message: string; orderId?: string };

  // Admin Actions - Categories
  addCategory: (name: string, iconName: string, imageUrl: string) => void;
  editCategory: (id: string, name: string, iconName: string, imageUrl: string) => void;
  deleteCategory: (id: string) => void;

  // Admin Actions - Products
  addProduct: (categoryId: string, name: string, description: string, imageUrl: string) => string;
  editProduct: (id: string, categoryId: string, name: string, description: string, imageUrl: string, isActive: boolean) => void;
  deleteProduct: (id: string) => void;

  // Admin Actions - Variants
  addVariant: (variant: Omit<ProductVariant, 'id'>) => void;
  editVariant: (id: string, variant: Partial<ProductVariant>) => void;
  deleteVariant: (id: string) => void;
  adjustStockQuantity: (variantId: string, newStock: number) => void;

  // Admin Actions - Orders & Stock Management
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => void;

  // Admin Actions - Banners
  addBanner: (title: string, subtitle: string, imageUrl: string, linkCategoryId?: string) => void;
  editBanner: (id: string, title: string, subtitle: string, imageUrl: string, linkCategoryId?: string, isActive?: boolean) => void;
  deleteBanner: (id: string) => void;

  // Admin Actions - Delivery Areas
  addDeliveryArea: (city: string, areaName: string, deliveryFee: number, estimatedTime: string) => void;
  editDeliveryArea: (id: string, city: string, areaName: string, deliveryFee: number, estimatedTime: string) => void;
  deleteDeliveryArea: (id: string) => void;

  // Notification Actions
  addNotification: (title: string, message: string, type: Notification['type'], userId?: string) => void;
  markNotificationsAsRead: () => void;
}

// Load initial state helper from LocalStorage or Fallbacks
const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const data = localStorage.getItem(`noman_sm_${key}`);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error(`Error loading state for ${key}:`, error);
    return fallback;
  }
};

const saveToStorage = (key: string, data: any) => {
  try {
    localStorage.setItem(`noman_sm_${key}`, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving state for ${key}:`, error);
  }
};

export const useSuperMarketStore = create<SuperMarketState>((set, get) => {
  // Initialize from storage or standard mock data
  const categories = loadFromStorage('categories', INITIAL_CATEGORIES);
  const products = loadFromStorage('products', INITIAL_PRODUCTS);
  const variants = loadFromStorage('variants', INITIAL_VARIANTS);
  const deliveryAreas = loadFromStorage('delivery_areas', INITIAL_DELIVERY_AREAS);
  const banners = loadFromStorage('banners', INITIAL_BANNERS);
  const orders = loadFromStorage('orders', [] as Order[]);
  const orderItems = loadFromStorage('order_items', [] as OrderItem[]);
  const notifications = loadFromStorage('notifications', INITIAL_NOTIFICATIONS);
  const userProfiles = loadFromStorage('user_profiles', [DEFAULT_USER, DEFAULT_ADMIN]);
  const wishlist = loadFromStorage('wishlist', [] as string[]);
  
  // Active user default (auto log in first user for demo convenience, but can switch)
  const currentUser = loadFromStorage('current_user', DEFAULT_USER as UserProfile | null);
  const cart = loadFromStorage('cart', [] as CartItem[]);

  // Sync state helper
  const syncState = (key: string, value: any) => {
    saveToStorage(key, value);
  };

  return {
    currentUser,
    userProfiles,
    categories,
    products,
    variants,
    deliveryAreas,
    banners,
    cart,
    wishlist,
    orders,
    orderItems,
    notifications,

    // Auth Actions
    setCurrentUser: (user) => {
      set({ currentUser: user });
      syncState('current_user', user);
    },

    login: (email, phone) => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanPhone = phone.trim();
      
      const { userProfiles } = get();
      const user = userProfiles.find(u => u.email.toLowerCase() === cleanEmail || u.phone === cleanPhone);

      if (user) {
        set({ currentUser: user });
        syncState('current_user', user);
        return { success: true, message: `Welcome back, ${user.name}!`, user };
      } else {
        // Automatically register standard users or prompt signup
        return { success: false, message: 'Account not found. Please register or sign up!' };
      }
    },

    signup: (name, email, phone, city, areaId, address) => {
      const cleanEmail = email.trim().toLowerCase();
      const { userProfiles } = get();

      if (userProfiles.some(u => u.email.toLowerCase() === cleanEmail)) {
        return { success: false, message: 'Email already registered.' };
      }

      const newUser: UserProfile = {
        id: `u-${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        phone: phone.trim(),
        city,
        areaId,
        address: address.trim(),
        isAdmin: false
      };

      const updatedProfiles = [...userProfiles, newUser];
      set({ userProfiles: updatedProfiles, currentUser: newUser });
      syncState('user_profiles', updatedProfiles);
      syncState('current_user', newUser);

      // Welcome Notification
      get().addNotification(
        'Welcome Aboard!',
        `Thank you for signing up at Noman Super Market. Your local area-based delivery rate for ${city} is active.`,
        'system',
        newUser.id
      );

      return { success: true, message: 'Registration successful!', user: newUser };
    },

    updateProfile: (profile) => {
      const { currentUser, userProfiles } = get();
      if (!currentUser) return;

      const updatedUser = { ...currentUser, ...profile };
      const updatedProfiles = userProfiles.map(u => u.id === currentUser.id ? updatedUser : u);

      set({ currentUser: updatedUser, userProfiles: updatedProfiles });
      syncState('current_user', updatedUser);
      syncState('user_profiles', updatedProfiles);
    },

    // Cart Actions
    addToCart: (productId, variantId, quantity) => {
      const { variants, cart } = get();
      const variant = variants.find(v => v.id === variantId);

      if (!variant) {
        return { success: false, message: 'Product variant not found.' };
      }

      if (!variant.isActive) {
        return { success: false, message: 'This variant is currently unavailable.' };
      }

      const existingCartItem = cart.find(item => item.variantId === variantId);
      const currentQtyInCart = existingCartItem ? existingCartItem.quantity : 0;
      const targetQty = currentQtyInCart + quantity;

      if (targetQty > variant.stockQuantity) {
        return { 
          success: false, 
          message: `Cannot add more. Only ${variant.stockQuantity} items in stock. (You have ${currentQtyInCart} in cart)` 
        };
      }

      let updatedCart: CartItem[];
      if (existingCartItem) {
        updatedCart = cart.map(item => 
          item.variantId === variantId 
            ? { ...item, quantity: targetQty } 
            : item
        );
      } else {
        updatedCart = [...cart, { productId, variantId, quantity }];
      }

      set({ cart: updatedCart });
      syncState('cart', updatedCart);
      return { success: true, message: 'Added to Cart successfully!' };
    },

    removeFromCart: (variantId) => {
      const updatedCart = get().cart.filter(item => item.variantId !== variantId);
      set({ cart: updatedCart });
      syncState('cart', updatedCart);
    },

    updateCartQuantity: (variantId, quantity) => {
      const { variants, cart } = get();
      const variant = variants.find(v => v.id === variantId);

      if (!variant) {
        return { success: false, message: 'Variant not found.' };
      }

      if (quantity <= 0) {
        get().removeFromCart(variantId);
        return { success: true, message: 'Item removed from cart.' };
      }

      if (quantity > variant.stockQuantity) {
        return { 
          success: false, 
          message: `Only ${variant.stockQuantity} items are available in stock.` 
        };
      }

      const updatedCart = cart.map(item => 
        item.variantId === variantId 
          ? { ...item, quantity } 
          : item
      );

      set({ cart: updatedCart });
      syncState('cart', updatedCart);
      return { success: true, message: 'Quantity updated.' };
    },

    clearCart: () => {
      set({ cart: [] });
      syncState('cart', []);
    },

    // Wishlist Actions
    toggleWishlist: (productId) => {
      const { wishlist } = get();
      const updatedWishlist = wishlist.includes(productId)
        ? wishlist.filter(id => id !== productId)
        : [...wishlist, productId];
      
      set({ wishlist: updatedWishlist });
      syncState('wishlist', updatedWishlist);
    },

    // Place Order & Deduct Stock
    placeOrder: (customerName, customerPhone, customerEmail, deliveryAddress, city, areaId, paymentMethod, notes) => {
      const { cart, products, variants, deliveryAreas, orders, orderItems, currentUser } = get();

      if (cart.length === 0) {
        return { success: false, message: 'Your cart is empty!' };
      }

      // 1. Stock Validation
      for (const item of cart) {
        const variant = variants.find(v => v.id === item.variantId);
        if (!variant) {
          return { success: false, message: 'One of the items in your cart is no longer available.' };
        }
        if (item.quantity > variant.stockQuantity) {
          return { 
            success: false, 
            message: `Out of Stock: "${variant.sku}" has only ${variant.stockQuantity} remaining, but you requested ${item.quantity}. Please update cart.` 
          };
        }
      }

      // 2. Fetch delivery area details
      const area = deliveryAreas.find(da => da.id === areaId);
      const deliveryFee = area ? area.deliveryFee : 150;

      // 3. Compute Subtotal
      let subtotal = 0;
      const snapshotItems: Omit<OrderItem, 'id' | 'orderId'>[] = [];

      for (const item of cart) {
        const product = products.find(p => p.id === item.productId);
        const variant = variants.find(v => v.id === item.variantId);
        
        if (product && variant) {
          const price = variant.price;
          subtotal += price * item.quantity;
          
          snapshotItems.push({
            productId: item.productId,
            variantId: item.variantId,
            productName: product.name,
            variantName: variant.name,
            price: price,
            quantity: item.quantity
          });
        }
      }

      const totalAmount = subtotal + deliveryFee;
      const orderId = `NSM-${Math.floor(100000 + Math.random() * 900000)}`;
      const userId = currentUser ? currentUser.id : 'guest';

      // 4. Create Order
      const newOrder: Order = {
        id: orderId,
        userId,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        deliveryAddress: deliveryAddress.trim(),
        city,
        areaId,
        deliveryFee,
        paymentMethod,
        paymentStatus: 'Pending',
        orderStatus: 'Pending',
        subtotal,
        totalAmount,
        createdAt: new Date().toISOString(),
        notes: notes?.trim()
      };

      // 5. Create Order Items
      const newOrderItems: OrderItem[] = snapshotItems.map((item, index) => ({
        ...item,
        id: `oi-${orderId}-${index}`,
        orderId: orderId
      }));

      // 6. Safe Stock Deduction & Check Low Stock Alerts
      const updatedVariants = variants.map(v => {
        const orderItem = cart.find(item => item.variantId === v.id);
        if (orderItem) {
          const finalStock = v.stockQuantity - orderItem.quantity;
          
          // Trigger Low Stock Alerts if drops below threshold
          if (finalStock <= v.lowStockThreshold) {
            setTimeout(() => {
              get().addNotification(
                `Low Stock Alert: ${v.sku}`,
                `Variant "${v.name}" of product falls below safe threshold. Current stock: ${finalStock}.`,
                'stock',
                'admin'
              );
            }, 100);
          }

          return { ...v, stockQuantity: finalStock };
        }
        return v;
      });

      // 7. Save to States & Persist
      const updatedOrders = [newOrder, ...orders];
      const updatedOrderItems = [...newOrderItems, ...orderItems];

      set({ 
        orders: updatedOrders, 
        orderItems: updatedOrderItems, 
        variants: updatedVariants,
        cart: [] // Clear cart after successful checkout
      });

      syncState('orders', updatedOrders);
      syncState('order_items', updatedOrderItems);
      syncState('variants', updatedVariants);
      syncState('cart', []);

      // Add customer notification
      get().addNotification(
        'Order Placed Successfully!',
        `Your order #${orderId} for PKR ${totalAmount.toLocaleString()} has been placed via ${paymentMethod}.`,
        'order',
        userId
      );

      return { success: true, message: 'Order placed successfully!', orderId };
    },

    // Admin Actions - Categories
    addCategory: (name, iconName, imageUrl) => {
      const { categories } = get();
      const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const newCategory: Category = {
        id: `cat-${Date.now()}`,
        name: name.trim(),
        slug,
        iconName,
        imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200'
      };

      const updated = [...categories, newCategory];
      set({ categories: updated });
      syncState('categories', updated);
    },

    editCategory: (id, name, iconName, imageUrl) => {
      const { categories } = get();
      const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const updated = categories.map(c => 
        c.id === id 
          ? { ...c, name: name.trim(), slug, iconName, imageUrl: imageUrl.trim() } 
          : c
      );
      set({ categories: updated });
      syncState('categories', updated);
    },

    deleteCategory: (id) => {
      const { categories } = get();
      const updated = categories.filter(c => c.id !== id);
      set({ categories: updated });
      syncState('categories', updated);
    },

    // Admin Actions - Products
    addProduct: (categoryId, name, description, imageUrl) => {
      const { products } = get();
      const newId = `p-${Date.now()}`;
      const newProduct: Product = {
        id: newId,
        categoryId,
        name: name.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
        isFeatured: false,
        isActive: true
      };

      const updated = [...products, newProduct];
      set({ products: updated });
      syncState('products', updated);
      return newId;
    },

    editProduct: (id, categoryId, name, description, imageUrl, isActive) => {
      const { products } = get();
      const updated = products.map(p => 
        p.id === id 
          ? { ...p, categoryId, name: name.trim(), description: description.trim(), imageUrl: imageUrl.trim(), isActive } 
          : p
      );
      set({ products: updated });
      syncState('products', updated);
    },

    deleteProduct: (id) => {
      const { products, variants } = get();
      const updatedProducts = products.filter(p => p.id !== id);
      const updatedVariants = variants.filter(v => v.productId !== id);
      
      set({ products: updatedProducts, variants: updatedVariants });
      syncState('products', updatedProducts);
      syncState('variants', updatedVariants);
    },

    // Admin Actions - Variants
    addVariant: (variant) => {
      const { variants } = get();
      const newVariant: ProductVariant = {
        ...variant,
        id: `v-${Date.now()}`,
        sku: variant.sku.trim().toUpperCase()
      };

      const updated = [...variants, newVariant];
      set({ variants: updated });
      syncState('variants', updated);
    },

    editVariant: (id, variantDetails) => {
      const { variants } = get();
      const updated = variants.map(v => 
        v.id === id 
          ? { ...v, ...variantDetails, sku: variantDetails.sku ? variantDetails.sku.toUpperCase() : v.sku } 
          : v
      );
      set({ variants: updated });
      syncState('variants', updated);
    },

    deleteVariant: (id) => {
      const { variants } = get();
      const updated = variants.filter(v => v.id !== id);
      set({ variants: updated });
      syncState('variants', updated);
    },

    adjustStockQuantity: (variantId, newStock) => {
      const { variants } = get();
      const updated = variants.map(v => 
        v.id === variantId 
          ? { ...v, stockQuantity: Math.max(0, newStock) } 
          : v
      );
      set({ variants: updated });
      syncState('variants', updated);
    },

    // Order Status & Stock Restore
    updateOrderStatus: (orderId, status) => {
      const { orders } = get();
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      const previousStatus = order.orderStatus;
      
      // Update status
      const updatedOrders = orders.map(o => 
        o.id === orderId 
          ? { 
              ...o, 
              orderStatus: status,
              paymentStatus: status === 'Delivered' ? ('Paid' as const) : o.paymentStatus
            } 
          : o
      );

      set({ orders: updatedOrders });
      syncState('orders', updatedOrders);

      // Create a user notification for order status updates
      get().addNotification(
        `Order Status Update: #${orderId}`,
        `Your order is now "${status}".`,
        'order',
        order.userId
      );

      // Handle Stock restoration if previous was not Cancelled, and now cancelling
      if (status === 'Cancelled' && previousStatus !== 'Cancelled') {
        get().cancelOrder(orderId);
      }
    },

    cancelOrder: (orderId) => {
      const { orders, orderItems, variants } = get();
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      // 1. Mark Order as Cancelled if not already done
      const updatedOrders = orders.map(o => 
        o.id === orderId 
          ? { ...o, orderStatus: 'Cancelled' as const, paymentStatus: o.paymentStatus === 'Paid' ? ('Refunded' as const) : o.paymentStatus } 
          : o
      );

      // 2. Stock Restoration Logic
      const itemsToRestore = orderItems.filter(item => item.orderId === orderId);
      const updatedVariants = variants.map(v => {
        const restorationItem = itemsToRestore.find(item => item.variantId === v.id);
        if (restorationItem) {
          return { ...v, stockQuantity: v.stockQuantity + restorationItem.quantity };
        }
        return v;
      });

      set({ orders: updatedOrders, variants: updatedVariants });
      syncState('orders', updatedOrders);
      syncState('variants', updatedVariants);

      get().addNotification(
        `Order Cancelled & Stock Restored`,
        `Order #${orderId} was cancelled. Stock counts for ordered products have been restored.`,
        'system',
        'admin'
      );
    },

    // Admin Actions - Banners
    addBanner: (title, subtitle, imageUrl, linkCategoryId) => {
      const { banners } = get();
      const newBanner: Banner = {
        id: `b-${Date.now()}`,
        title,
        subtitle,
        imageUrl,
        linkCategoryId,
        isActive: true
      };

      const updated = [...banners, newBanner];
      set({ banners: updated });
      syncState('banners', updated);
    },

    editBanner: (id, title, subtitle, imageUrl, linkCategoryId, isActive) => {
      const { banners } = get();
      const updated = banners.map(b => 
        b.id === id 
          ? { ...b, title, subtitle, imageUrl, linkCategoryId, isActive: isActive ?? b.isActive } 
          : b
      );
      set({ banners: updated });
      syncState('banners', updated);
    },

    deleteBanner: (id) => {
      const { banners } = get();
      const updated = banners.filter(b => b.id !== id);
      set({ banners: updated });
      syncState('banners', updated);
    },

    // Admin Actions - Delivery Areas
    addDeliveryArea: (city, areaName, deliveryFee, estimatedTime) => {
      const { deliveryAreas } = get();
      const newArea: DeliveryArea = {
        id: `area-${Date.now()}`,
        city,
        areaName,
        deliveryFee,
        estimatedTime
      };

      const updated = [...deliveryAreas, newArea];
      set({ deliveryAreas: updated });
      syncState('delivery_areas', updated);
    },

    editDeliveryArea: (id, city, areaName, deliveryFee, estimatedTime) => {
      const { deliveryAreas } = get();
      const updated = deliveryAreas.map(da => 
        da.id === id 
          ? { ...da, city, areaName, deliveryFee, estimatedTime } 
          : da
      );
      set({ deliveryAreas: updated });
      syncState('delivery_areas', updated);
    },

    deleteDeliveryArea: (id) => {
      const { deliveryAreas } = get();
      const updated = deliveryAreas.filter(da => da.id !== id);
      set({ deliveryAreas: updated });
      syncState('delivery_areas', updated);
    },

    // Notifications Management
    addNotification: (title, message, type, userId = 'all') => {
      const { notifications } = get();
      const newNotif: Notification = {
        id: `n-${Date.now()}`,
        userId,
        title,
        message,
        type,
        isRead: false,
        createdAt: new Date().toISOString()
      };

      const updated = [newNotif, ...notifications];
      set({ notifications: updated });
      syncState('notifications', updated);
    },

    markNotificationsAsRead: () => {
      const { notifications } = get();
      const updated = notifications.map(n => ({ ...n, isRead: true }));
      set({ notifications: updated });
      syncState('notifications', updated);
    }
  };
});
