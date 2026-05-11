import { Restaurant, Reservation, AdminUser } from '@/types';

export const restaurants: Restaurant[] = [
  {
    id: 'loc-1',
    name: 'Harvest Table — Downtown',
    address: '142 Main Street',
    city: 'Portland, OR 97201',
    phone: '(503) 555-0142',
    hours: { open: '11:00', close: '22:00' },
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    tables: [
      { id: 't-1-1', restaurantId: 'loc-1', name: 'Table 1', capacity: 2, location: 'indoor' },
      { id: 't-1-2', restaurantId: 'loc-1', name: 'Table 2', capacity: 2, location: 'indoor' },
      { id: 't-1-3', restaurantId: 'loc-1', name: 'Table 3', capacity: 4, location: 'indoor' },
      { id: 't-1-4', restaurantId: 'loc-1', name: 'Table 4', capacity: 4, location: 'indoor' },
      { id: 't-1-5', restaurantId: 'loc-1', name: 'Table 5', capacity: 6, location: 'indoor' },
      { id: 't-1-6', restaurantId: 'loc-1', name: 'Table 6', capacity: 8, location: 'indoor' },
      { id: 't-1-7', restaurantId: 'loc-1', name: 'Patio 1', capacity: 4, location: 'outdoor' },
      { id: 't-1-8', restaurantId: 'loc-1', name: 'Patio 2', capacity: 6, location: 'outdoor' },
      { id: 't-1-9', restaurantId: 'loc-1', name: 'Bar 1', capacity: 2, location: 'bar' },
      { id: 't-1-10', restaurantId: 'loc-1', name: 'Bar 2', capacity: 2, location: 'bar' },
    ],
  },
  {
    id: 'loc-2',
    name: 'Harvest Table — Waterfront',
    address: '88 Harbor Boulevard',
    city: 'Portland, OR 97209',
    phone: '(503) 555-0188',
    hours: { open: '11:00', close: '23:00' },
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    tables: [
      { id: 't-2-1', restaurantId: 'loc-2', name: 'Table 1', capacity: 2, location: 'indoor' },
      { id: 't-2-2', restaurantId: 'loc-2', name: 'Table 2', capacity: 4, location: 'indoor' },
      { id: 't-2-3', restaurantId: 'loc-2', name: 'Table 3', capacity: 4, location: 'indoor' },
      { id: 't-2-4', restaurantId: 'loc-2', name: 'Table 4', capacity: 6, location: 'indoor' },
      { id: 't-2-5', restaurantId: 'loc-2', name: 'Table 5', capacity: 8, location: 'indoor' },
      { id: 't-2-6', restaurantId: 'loc-2', name: 'Terrace 1', capacity: 4, location: 'outdoor' },
      { id: 't-2-7', restaurantId: 'loc-2', name: 'Terrace 2', capacity: 6, location: 'outdoor' },
      { id: 't-2-8', restaurantId: 'loc-2', name: 'Bar 1', capacity: 2, location: 'bar' },
    ],
  },
  {
    id: 'loc-3',
    name: 'Harvest Table — Hillside',
    address: '305 Summit Avenue',
    city: 'Portland, OR 97210',
    phone: '(503) 555-0305',
    hours: { open: '17:00', close: '22:00' },
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800',
    tables: [
      { id: 't-3-1', restaurantId: 'loc-3', name: 'Table 1', capacity: 2, location: 'indoor' },
      { id: 't-3-2', restaurantId: 'loc-3', name: 'Table 2', capacity: 2, location: 'indoor' },
      { id: 't-3-3', restaurantId: 'loc-3', name: 'Table 3', capacity: 4, location: 'indoor' },
      { id: 't-3-4', restaurantId: 'loc-3', name: 'Table 4', capacity: 6, location: 'indoor' },
      { id: 't-3-5', restaurantId: 'loc-3', name: 'Private Room', capacity: 10, location: 'indoor' },
      { id: 't-3-6', restaurantId: 'loc-3', name: 'Garden 1', capacity: 4, location: 'outdoor' },
      { id: 't-3-7', restaurantId: 'loc-3', name: 'Bar 1', capacity: 2, location: 'bar' },
    ],
  },
];

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];
const d1 = new Date(today); d1.setDate(d1.getDate() + 1);
const d2 = new Date(today); d2.setDate(d2.getDate() + 2);
const d3 = new Date(today); d3.setDate(d3.getDate() + 3);
const d4 = new Date(today); d4.setDate(d4.getDate() + 5);
const d5 = new Date(today); d5.setDate(d5.getDate() + 7);

export const seedReservations: Reservation[] = [
  { id: 'res-1', restaurantId: 'loc-1', restaurantName: 'Harvest Table — Downtown', tableId: 't-1-3', customerName: 'Sarah Mitchell', customerEmail: 'sarah@email.com', customerPhone: '(503) 555-1001', date: formatDate(d1), timeSlot: '18:00', guests: 4, status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'res-2', restaurantId: 'loc-1', restaurantName: 'Harvest Table — Downtown', tableId: 't-1-5', customerName: 'James Cooper', customerEmail: 'james@email.com', customerPhone: '(503) 555-1002', date: formatDate(d1), timeSlot: '19:00', guests: 5, status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'res-3', restaurantId: 'loc-1', restaurantName: 'Harvest Table — Downtown', tableId: 't-1-1', customerName: 'Emily Chen', customerEmail: 'emily@email.com', customerPhone: '(503) 555-1003', date: formatDate(d2), timeSlot: '12:00', guests: 2, status: 'pending', createdAt: new Date().toISOString() },
  { id: 'res-4', restaurantId: 'loc-2', restaurantName: 'Harvest Table — Waterfront', tableId: 't-2-4', customerName: 'Michael Torres', customerEmail: 'michael@email.com', customerPhone: '(503) 555-1004', date: formatDate(d2), timeSlot: '19:30', guests: 6, status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'res-5', restaurantId: 'loc-2', restaurantName: 'Harvest Table — Waterfront', tableId: 't-2-2', customerName: 'Lisa Park', customerEmail: 'lisa@email.com', customerPhone: '(503) 555-1005', date: formatDate(d3), timeSlot: '18:30', guests: 3, status: 'pending', createdAt: new Date().toISOString() },
  { id: 'res-6', restaurantId: 'loc-3', restaurantName: 'Harvest Table — Hillside', tableId: 't-3-5', customerName: 'David Nguyen', customerEmail: 'david@email.com', customerPhone: '(503) 555-1006', date: formatDate(d4), timeSlot: '19:00', guests: 8, status: 'confirmed', specialRequests: 'Birthday celebration', createdAt: new Date().toISOString() },
  { id: 'res-7', restaurantId: 'loc-1', restaurantName: 'Harvest Table — Downtown', tableId: 't-1-7', customerName: 'Anna Rodriguez', customerEmail: 'anna@email.com', customerPhone: '(503) 555-1007', date: formatDate(d5), timeSlot: '12:30', guests: 4, status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'res-8', restaurantId: 'loc-2', restaurantName: 'Harvest Table — Waterfront', tableId: 't-2-6', customerName: 'Robert Kim', customerEmail: 'robert@email.com', customerPhone: '(503) 555-1008', date: formatDate(d1), timeSlot: '20:00', guests: 4, status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'res-9', restaurantId: 'loc-3', restaurantName: 'Harvest Table — Hillside', tableId: 't-3-3', customerName: 'Grace Williams', customerEmail: 'grace@email.com', customerPhone: '(503) 555-1009', date: formatDate(d3), timeSlot: '18:00', guests: 3, status: 'cancelled', createdAt: new Date().toISOString() },
  { id: 'res-10', restaurantId: 'loc-1', restaurantName: 'Harvest Table — Downtown', tableId: 't-1-6', customerName: 'Thomas Brown', customerEmail: 'thomas@email.com', customerPhone: '(503) 555-1010', date: formatDate(d2), timeSlot: '19:00', guests: 7, status: 'confirmed', createdAt: new Date().toISOString() },
];

export const adminUsers: AdminUser[] = [
  { id: 'admin-1', email: 'admin@harvesttable.com', name: 'Alex Morgan', role: 'admin' },
];

export const featuredDishes = [
  { name: 'Herb-Crusted Salmon', desc: 'Wild-caught with seasonal vegetables and lemon beurre blanc', price: '$32', image: '🐟' },
  { name: 'Truffle Mushroom Risotto', desc: 'Arborio rice with forest mushrooms and aged parmesan', price: '$26', image: '🍄' },
  { name: 'Grilled Filet Mignon', desc: '8oz center-cut with roasted garlic mash and red wine jus', price: '$44', image: '🥩' },
  { name: 'Harvest Bowl', desc: 'Quinoa, roasted squash, cranberries, pecans, and maple vinaigrette', price: '$18', image: '🥗' },
];

export const testimonials = [
  { name: 'Jennifer S.', text: 'The best dining experience in Portland. The farm-to-table concept really shines through in every bite.', rating: 5 },
  { name: 'Marcus L.', text: 'Incredible ambiance and even better food. The reservation system made it so easy to book for our anniversary.', rating: 5 },
  { name: 'Priya K.', text: 'We love the Waterfront location! The terrace dining at sunset is absolutely magical.', rating: 5 },
];
