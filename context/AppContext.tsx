'use client';

import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';

export interface CartItem {
  id: string;
  title: string;
  instr: string;
  price: number;
  oldPrice?: number;
  thumbCls: string;
  icon: string;
}

export interface User {
  name: string;
  email: string;
}

interface AppState {
  cart: CartItem[];
  user: User | null;
  toast: string | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  signIn: (name: string) => void;
  signOut: () => void;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppState | null>(null);

const CART_KEY = 'lt_cart';
const USER_KEY = 'lt_user';

function safeRead<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hydrated = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCart(safeRead<CartItem[]>(CART_KEY) ?? []);
    setUser(safeRead<User>(USER_KEY));
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    if (!hydrated.current) return;
    try { localStorage.setItem(USER_KEY, JSON.stringify(user)); } catch {}
  }, [user]);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => prev.some(x => x.id === item.id) ? prev : [...prev, item]);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(x => x.id !== id));
  }, []);

  const signIn = useCallback((name: string) => {
    setUser({ name, email: name.toLowerCase().replace(/\s+/g, '.') + '@example.com' });
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <AppContext.Provider value={{ cart, user, toast, addToCart, removeFromCart, signIn, signOut, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
