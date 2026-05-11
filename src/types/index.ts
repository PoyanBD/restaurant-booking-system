export interface Restaurant {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: { open: string; close: string };
  tables: Table[];
  image: string;
}

export interface Table {
  id: string;
  restaurantId: string;
  name: string;
  capacity: number;
  location: 'indoor' | 'outdoor' | 'bar';
}

export interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  tableId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  timeSlot: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  specialRequests?: string;
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  remainingCapacity: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager';
}

export type ThemeMode = 'light' | 'dark';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
