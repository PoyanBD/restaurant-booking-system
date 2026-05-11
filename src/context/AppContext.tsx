import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Reservation, ThemeMode, Toast as ToastType } from '@/types';
import { seedReservations } from '@/data/seed';

interface AppContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  reservations: Reservation[];
  addReservation: (r: Reservation) => void;
  updateReservation: (id: string, updates: Partial<Reservation>) => void;
  deleteReservation: (id: string) => void;
  isAdmin: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
  toasts: ToastType[];
  addToast: (message: string, type: ToastType['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ht-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('ht-reservations');
    return saved ? JSON.parse(saved) : seedReservations;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('ht-admin') === 'true';
  });

  const [toasts, setToasts] = useState<ToastType[]>([]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('ht-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ht-reservations', JSON.stringify(reservations));
  }, [reservations]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const addReservation = useCallback((r: Reservation) => {
    setReservations(prev => [...prev, r]);
  }, []);

  const updateReservation = useCallback((id: string, updates: Partial<Reservation>) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  const deleteReservation = useCallback((id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  }, []);

  const loginAdmin = useCallback((email: string, password: string) => {
    if (email === 'admin@harvesttable.com' && password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('ht-admin', 'true');
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
    localStorage.removeItem('ht-admin');
  }, []);

  const addToast = useCallback((message: string, type: ToastType['type']) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme, reservations, addReservation, updateReservation,
      deleteReservation, isAdmin, loginAdmin, logoutAdmin, toasts, addToast, removeToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
