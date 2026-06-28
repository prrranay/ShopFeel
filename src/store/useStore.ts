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
  status: 'Confirmed' | 'Preparing' | 'Packed' | 'Rider Assigned' | 'On the Way' | 'Delivered';
  progress: number; // 0 to 100
  address: string;
  paymentMethod: string;
  riderName?: string;
  riderRating?: string;
  riderAvatar?: string;
}

interface SimulatorState {
  cart: CartItem[];
  wishlist: string[]; // Product IDs
  savedAmount: number; // Simulated total savings (starts at 8430)
  points: number; // starts at 750
  level: number; // starts at 12
  orders: SimulatedOrder[];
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
  
  // Points / Level Actions
  addPoints: (amount: number) => void;
  setHasHydrated: (state: boolean) => void;
}

export const useStore = create<SimulatorState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      savedAmount: 8430, // Start with ₹8,430 (or $8,430) as per design
      points: 750, // Start with 750 pts
      level: 12, // Start with level 12
      orders: [],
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
          savedPrice: total, // Simulating that the money was saved!
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'Confirmed',
          progress: 10,
          address,
          paymentMethod,
          riderName: 'Marcus Rodriguez',
          riderRating: '4.9',
          riderAvatar: 'delivery_guy.jpg'
        };
        
        set((state) => {
          // Increment level if points cross threshold
          let newPoints = state.points + 150;
          let newLevel = state.level;
          if (newPoints >= 1000) {
            newLevel += 1;
            newPoints = newPoints - 1000;
          }
          
          return {
            orders: [newOrder, ...state.orders],
            savedAmount: state.savedAmount + total, // Money is simulated saved!
            points: newPoints,
            level: newLevel,
            cart: [] // empty cart
          };
        });
        
        return orderId;
      },
      
      updateOrderStatus: (orderId, status, progress) => set((state) => ({
        orders: state.orders.map((o) => 
          o.id === orderId ? { ...o, status, progress } : o
        )
      })),
      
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
      name: 'shopfeel-simulator-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
