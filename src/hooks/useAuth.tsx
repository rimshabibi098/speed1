'use client';

import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';

// --- Types ---
interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'CLIENT';
  lastLogin: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'SET_AUTH'; payload: { user: User; token: string } }
  | { type: 'PURGE_AUTH' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'SET_LOADING'; payload: boolean };

// --- Initial State ---
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// --- Reducer Logic ---
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_AUTH':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'PURGE_AUTH':
      return { ...initialState, isLoading: false };
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

// --- Context Definition ---
const AuthContext = createContext<{
  state: AuthState;
  setAuth: (user: User, token: string) => void;
  purgeAuth: () => void;
  updateUser: (data: Partial<User>) => void;
} | undefined>(undefined);

// --- Provider Component ---
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedAuth = localStorage.getItem('ds-auth-storage');
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth);
        // Payload check: Ensure user and token exist before dispatching
        if (parsed.user && parsed.token) {
          dispatch({ type: 'SET_AUTH', payload: parsed });
        }
      } catch (e) {
        localStorage.removeItem('ds-auth-storage');
      }
    }
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const setAuth = (user: User, token: string) => {
    localStorage.setItem('ds-auth-storage', JSON.stringify({ user, token }));
    dispatch({ type: 'SET_AUTH', payload: { user, token } });
  };

  const purgeAuth = () => {
    localStorage.removeItem('ds-auth-storage');
    dispatch({ type: 'PURGE_AUTH' });
  };

  const updateUser = (data: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: data });
    const saved = localStorage.getItem('ds-auth-storage');
    if (saved) {
      const parsed = JSON.parse(saved);
      localStorage.setItem('ds-auth-storage', JSON.stringify({ 
        ...parsed, 
        user: { ...parsed.user, ...data } 
      }));
    }
  };

  // IMPORTANT: Ensure this always returns a valid ReactNode
  return (
    <AuthContext.Provider value={{ state, setAuth, purgeAuth, updateUser }}>
      {isMounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
    </AuthContext.Provider>
  );
};

// --- Custom Hook ---
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};