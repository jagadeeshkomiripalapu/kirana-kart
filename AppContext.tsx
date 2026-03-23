import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Shop, Order, User, Partner, CartItem, CategoryType, UserRole, DeliveryStatus } from './types';
import { INITIAL_PRODUCTS, INITIAL_SHOPS, INITIAL_PARTNERS } from './constants';

interface AppContextType {
  products: Product[];
  shops: Shop[];
  orders: Order[];
  users: User[];
  partners: Partner[];
  currentUser: User | null;
  cart: CartItem[];
  notification: string | null;
  showNotification: (msg: string) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  placeOrder: (details: { address: string; city: string; pincode: string; lat?: number; lng?: number; phone: string; deliveryFee: number }) => void;
  login: (user: User) => void;
  logout: () => void;
  updateProducts: (newProducts: Product[]) => void;
  updateShops: (newShops: Shop[]) => void;
  addPartner: (partner: Partner) => void;
  removePartner: (id: string) => void;
  assignOrder: (orderId: string, partnerId: string) => void;
  updateOrderStatus: (orderId: string, newStatus: DeliveryStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kk_products_v3');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [shops, setShops] = useState<Shop[]>(() => {
    const saved = localStorage.getItem('kk_shops_v3');
    return saved ? JSON.parse(saved) : INITIAL_SHOPS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kk_orders_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('kk_users_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [partners, setPartners] = useState<Partner[]>(() => {
    const saved = localStorage.getItem('kk_partners_v3');
    return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kk_currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kk_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('kk_products_v3', JSON.stringify(products));
    localStorage.setItem('kk_shops_v3', JSON.stringify(shops));
    localStorage.setItem('kk_orders_v3', JSON.stringify(orders));
    localStorage.setItem('kk_users_v3', JSON.stringify(users));
    localStorage.setItem('kk_partners_v3', JSON.stringify(partners));
    localStorage.setItem('kk_currentUser', JSON.stringify(currentUser));
    localStorage.setItem('kk_cart', JSON.stringify(cart));
  }, [products, shops, orders, users, partners, currentUser, cart]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const cartItemId = `${item.id}-${item.selectedBrandId}-${item.selectedUnit}`;
      const existing = prev.find(i => `${i.id}-${i.selectedBrandId}-${i.selectedUnit}` === cartItemId);
      if (existing) {
        return prev.map(i => `${i.id}-${i.selectedBrandId}-${i.selectedUnit}` === cartItemId 
          ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
    showNotification(`Added ${item.name} to craft!`);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => `${item.id}-${item.selectedBrandId}-${item.selectedUnit}` !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (details: { address: string; city: string; pincode: string; lat?: number; lng?: number; phone: string; deliveryFee: number }) => {
    if (!currentUser) return;
    const now = new Date();
    const itemTotal = cart.reduce((acc, item) => acc + (item.calculatedPrice * item.quantity), 0);
    
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: details.phone,
      address: details.address,
      city: details.city,
      pincode: details.pincode,
      lat: details.lat,
      lng: details.lng,
      items: [...cart],
      itemTotal,
      deliveryFee: details.deliveryFee,
      total: itemTotal + details.deliveryFee,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      status: 'Pending'
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    showNotification("Order placed successfully!");
  };

  const login = (user: User) => {
    setCurrentUser(user);
    setUsers(prev => prev.some(u => u.email === user.email) ? prev : [...prev, user]);
  };

  const logout = () => { setCurrentUser(null); clearCart(); };

  const updateProducts = (newProducts: Product[]) => setProducts(newProducts);
  const updateShops = (newShops: Shop[]) => setShops(newShops);
  
  const addPartner = (partner: Partner) => setPartners(prev => [...prev, partner]);
  const removePartner = (id: string) => setPartners(prev => prev.filter(p => p.id !== id));
  
  const assignOrder = (orderId: string, partnerId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;
    const prevPartnerId = targetOrder.assignedPartnerId;

    // 1. Update the order state
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Assigned', assignedPartnerId: partnerId } : o));
    
    // 2. Clear from previous partner and add to new partner
    setPartners(prev => prev.map(p => {
      let assigned = [...p.assignedOrders];
      
      // Cleanup previous assignment
      if (prevPartnerId && p.id === prevPartnerId) {
        assigned = assigned.filter(id => id !== orderId);
      }
      
      // Handle new assignment
      if (p.id === partnerId) {
        if (!assigned.includes(orderId)) {
          assigned.push(orderId);
        }
      } else if (!partnerId && prevPartnerId && p.id === prevPartnerId) {
        // Handle unassignment (if partnerId passed is empty)
        assigned = assigned.filter(id => id !== orderId);
      }
      
      return { ...p, assignedOrders: assigned };
    }));

    showNotification(partnerId ? "Partner Assigned!" : "Partner Unassigned!");
  };
  
  const updateOrderStatus = (orderId: string, newStatus: DeliveryStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  return (
    <AppContext.Provider value={{
      products, shops, orders, users, partners, currentUser, cart, notification,
      showNotification, addToCart, removeFromCart, clearCart, placeOrder, login, logout,
      updateProducts, updateShops, addPartner, removePartner, assignOrder, updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};