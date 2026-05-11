import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToastContainer from '@/components/ToastContainer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Locations from '@/pages/Locations';
import ReservationPage from '@/pages/Reservation';
import Confirmation from '@/pages/Confirmation';
import BookingLookup from '@/pages/BookingLookup';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';
import ReservationManagement from '@/pages/ReservationManagement';
import Analytics from '@/pages/Analytics';
import SettingsPage from '@/pages/Settings';
import NotFound from '@/pages/NotFound';
import { ReactNode } from 'react';

function AdminGuard({ children }: { children: ReactNode }) {
  const { isAdmin } = useApp();
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ToastContainer />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/reserve" element={<ReservationPage />} />
          <Route path="/confirmation/:id" element={<Confirmation />} />
          <Route path="/lookup" element={<BookingLookup />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
          <Route path="/admin/reservations" element={<AdminGuard><ReservationManagement /></AdminGuard>} />
          <Route path="/admin/analytics" element={<AdminGuard><Analytics /></AdminGuard>} />
          <Route path="/admin/settings" element={<AdminGuard><SettingsPage /></AdminGuard>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
