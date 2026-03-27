'use client';

import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';

// --- Types ---
interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
}

interface CartState {
  items: Car[];
  totalCount: number;
  totalPrice: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Car }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE_CART'; payload: Car[] };

// --- Reducer Logic ---
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Prevent duplicate reservations of the same unique vehicle
      if (state.items.find((item) => item.id === action.payload.id)) return state;
      
      const newItems = [...state.items, action.payload];
      return {
        items: newItems,
        totalCount: newItems.length,
        totalPrice: newItems.reduce((acc, item) => acc + item.price, 0),
      };
    }
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((item) => item.id !== action.payload);
      return {
        items: newItems,
        totalCount: newItems.length,
        totalPrice: newItems.reduce((acc, item) => acc + item.price, 0),
      };
    }
    case 'CLEAR_CART':
      return { items: [], totalCount: 0, totalPrice: 0 };
    
    case 'HYDRATE_CART':
      return {
        items: action.payload,
        totalCount: action.payload.length,
        totalPrice: action.payload.reduce((acc, item) => acc + item.price, 0),
      };
    default:
      return state;
  }
};

// --- Context ---
const CartContext = createContext<{
  state: CartState;
  addItem: (car: Car) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
} | undefined>(undefined);

// --- Provider ---
export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    totalCount: 0,
    totalPrice: 0,
  });

  const [isMounted, setIsMounted] = useState(false);

  // 1. Persist to LocalStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const savedCart = localStorage.getItem('ds-cart-storage');
    if (savedCart) {
      try {
        dispatch({ type: 'HYDRATE_CART', payload: JSON.parse(savedCart) });
      } catch (e) {
        localStorage.removeItem('ds-cart-storage');
      }
    }
  }, []);

  // 2. Save to LocalStorage whenever items change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('ds-cart-storage', JSON.stringify(state.items));
    }
  }, [state.items, isMounted]);

  const addItem = (car: Car) => dispatch({ type: 'ADD_ITEM', payload: car });
  const removeItem = (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, clearCart }}>
      {/* Hydration Guard: Prevents UI mismatch between Server and Client */}
      {isMounted ? children : null}
    </CartContext.Provider>
  );
};

// --- Hook ---
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};