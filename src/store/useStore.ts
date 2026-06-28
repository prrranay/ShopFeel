import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
  category?: string;
  description?: string;
}

export interface SimulatedOrder {
  id: string;
  items: CartItem[];
  totalPrice: number;
  savedPrice: number;
  timestamp: string;
  status: 'Confirmed' | 'Preparing' | 'Packed' | 'Rider Assigned' | 'Out for Delivery' | 'Almost There' | 'Delivered';
  progress: number; // 0 to 100
  address: string;
  paymentMethod: string;
  riderName?: string;
  riderRating?: string;
  riderAvatar?: string;
  unboxed?: boolean;
}

interface SimulatorState {
  cart: CartItem[];
  wishlist: string[]; // Product IDs
  savedAmount: number; // Simulated total savings (starts at 8430)
  points: number; // starts at 750 (acts as XP)
  level: number; // starts at 12
  orders: SimulatedOrder[];
  unboxedOrders: string[]; // Tracks which orders have been unboxed
  streak: number; // starts at 5
  longestStreak: number; // starts at 12
  impulsePurchasesAvoided: number; // starts at 12
  hasHydrated: boolean;
  
  // Cart Actions
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist Actions
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  
  // Order Actions
  createOrder: (address: string, paymentMethod: string) => string; // Returns orderId
  updateOrderStatus: (orderId: string, status: SimulatedOrder['status'], progress: number) => void;
  claimSavings: (orderId: string, amount: number, xp: number) => void;
  
  // Points / Level Actions
  addPoints: (amount: number) => void;
  setHasHydrated: (state: boolean) => void;
}

export const useStore = create<SimulatorState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      savedAmount: 8430, // Starts at $8,430 (or ₹8,430)
      points: 750, // Starts at 750 XP
      level: 12, // Starts at level 12
      orders: [],
      unboxedOrders: [],
      streak: 5,
      longestStreak: 12,
      impulsePurchasesAvoided: 12,
      hasHydrated: false,
      
      addToCart: (item) => set((state) => {
        const existingIndex = state.cart.findIndex(
          (i) => i.id === item.id && i.size === item.size
        );
        if (existingIndex > -1) {
          const newCart = [...state.cart];
          newCart[existingIndex].quantity += 1;
          return { cart: newCart };
        }
        return { cart: [...state.cart, { ...item, quantity: 1 }] };
      }),
      
      removeFromCart: (id, size) => set((state) => ({
        cart: state.cart.filter((i) => !(i.id === id && i.size === size))
      })),
      
      updateQuantity: (id, size, quantity) => set((state) => {
        if (quantity <= 0) {
          return { cart: state.cart.filter((i) => !(i.id === id && i.size === size)) };
        }
        return {
          cart: state.cart.map((i) => 
            i.id === id && i.size === size ? { ...i, quantity } : i
          )
        };
      }),
      
      clearCart: () => set({ cart: [] }),
      
      toggleFavorite: (id) => set((state) => {
        const wishlist = state.wishlist.includes(id)
          ? state.wishlist.filter((favId) => favId !== id)
          : [...state.wishlist, id];
        return { wishlist };
      }),
      
      isFavorite: (id) => {
        return get().wishlist.includes(id);
      },
      
      createOrder: (address, paymentMethod) => {
        const orderId = `SF-${Math.floor(1000 + Math.random() * 9000)}`;
        const cartItems = get().cart;
        
        // Calculate subtotal
        const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        
        const newOrder: SimulatedOrder = {
          id: orderId,
          items: cartItems,
          totalPrice: total + 12.50, // subtotal + tax
          savedPrice: total,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'Confirmed',
          progress: 10,
          address,
          paymentMethod,
          riderName: 'Marcus Rodriguez',
          riderRating: '4.9',
          riderAvatar: 'delivery_guy.jpg',
          unboxed: false
        };
        
        set((state) => ({
          orders: [newOrder, ...state.orders],
          cart: [] // Empty cart
        }));
        
        return orderId;
      },
      
      updateOrderStatus: (orderId, status, progress) => set((state) => ({
        orders: state.orders.map((o) => 
          o.id === orderId ? { ...o, status, progress } : o
        )
      })),
      
      claimSavings: (orderId, amount, xp) => set((state) => {
        if (state.unboxedOrders.includes(orderId)) return {}; // Already claimed
        
        let newPoints = state.points + xp;
        let newLevel = state.level;
        if (newPoints >= 1000) {
          newLevel += 1;
          newPoints = newPoints - 1000;
        }
        
        const newStreak = state.streak + 1;
        const newLongest = newStreak > state.longestStreak ? newStreak : state.longestStreak;
        
        return {
          unboxedOrders: [...state.unboxedOrders, orderId],
          savedAmount: state.savedAmount + amount,
          points: newPoints,
          level: newLevel,
          streak: newStreak,
          longestStreak: newLongest,
          impulsePurchasesAvoided: state.impulsePurchasesAvoided + 1,
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, unboxed: true } : o
          )
        };
      }),
      
      addPoints: (amount) => set((state) => {
        let newPoints = state.points + amount;
        let newLevel = state.level;
        if (newPoints >= 1000) {
          newLevel += 1;
          newPoints = newPoints - 1000;
        }
        return { points: newPoints, level: newLevel };
      }),
      
      setHasHydrated: (state) => set({ hasHydrated: state })
    }),
    {
      name: 'shopfeel-simulator-storage-v2',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
