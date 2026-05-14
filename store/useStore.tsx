import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: number | string;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity?: number;
}

export interface Order {
  id: string;
  items: Product[];
  total: number;
  date: string;
  customer: {
    name: string;
    phone: string;
    address: string;
  };
}

interface StoreState {
  products: Product[];
  cart: Product[];
  orders: Order[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (updatedProduct: Product) => void;
  deleteProduct: (id: number | string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number | string) => void;
  updateQuantity: (id: number | string, delta: number) => void;
  clearCart: () => void;
  createOrder: (orderData: Omit<Order, 'id' | 'date'>) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      products: [],
      cart: [],
      orders: [],

      setProducts: (products) => set({ 
        products: products.filter(p => p.category.includes('clothing')) 
      }),

      addProduct: (newProduct) => set((state) => ({
        products: [newProduct, ...state.products]
      })),

      updateProduct: (updatedProduct) => set((state) => ({
        products: state.products.map(p => p.id === updatedProduct.id ? updatedProduct : p)
      })),

      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),

      addToCart: (product) => set((state) => {
        const existing = state.cart.find(item => item.id === product.id);
        if (existing) {
          return {
            cart: state.cart.map(item => 
              item.id === product.id 
                ? { ...item, quantity: (item.quantity || 1) + 1 } 
                : item
            )
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),

      updateQuantity: (id, delta) => set((state) => ({
        cart: state.cart.map(item => 
          item.id === id 
            ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) } 
            : item
        )
      })),

      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item.id !== id)
      })),

      clearCart: () => set({ cart: [] }),

      createOrder: (orderData) => set((state) => ({
        orders: [{ ...orderData, id: `ORD-${Date.now()}`, date: new Date().toLocaleString() }, ...state.orders],
        cart: [], 
      })),
    }),
    { name: 'limestreet-storage' }
  )
);