import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { format, parseISO } from 'date-fns';
import { CheckCircle, CalendarDays, Clock, Users, MapPin, Copy, XCircle, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Confirmation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { reservations, updateReservation, addToast } = useApp();
  const [copied, setCopied] = useState(false);
  const reservation = reservations.find(r => r.id === id);

  if (!reservation) {
    return (
      <div className="page-container text-center">
        <div className="card max-w-md mx-auto">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold mb-2">Reservation Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">We couldn't find this reservation. It may have been cancelled or the link may be invalid.</p>
          <Link to="/reserve" className="btn-primary">Make a New Reservation</Link>
        </div>
      </div>
    );
  }

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(reservation.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCancel = () => {
    updateReservation(reservation.id, { status: 'cancelled' });
    addToast('Reservation cancelled successfully.', 'info');
    navigate('/');
  };

  return (
    <div className="page-container animate-fade-in max-w-2xl">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-2">Reservation Confirmed!</h1>
        <p className="text-gray-600 dark:text-gray-400">Your table is reserved. We look forward to seeing you!</p>
      </div>

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-lg font-semibold">Reservation Details</h2>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            reservation.status === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
            reservation.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
            reservation.status === 'cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
            'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
          }`}>
            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Restaurant</p>
              <p className="font-medium">{reservation.restaurantName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-brand-500 shrink-0" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
              <p className="font-medium">{format(parseISO(reservation.date), 'EEEE, MMMM d, yyyy')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-brand-500 shrink-0" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Time</p>
              <p className="font-medium">{formatTime(reservation.timeSlot)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-brand-500 shrink-0" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Guests</p>
              <p className="font-medium">{reservation.guests}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mt-4">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-brand-500 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <p className="font-medium">{reservation.customerEmail}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-500 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                <p className="font-medium">{reservation.customerPhone}</p>
              </div>
            </div>
          </div>

          {reservation.specialRequests && (
            <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mt-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Special Requests</p>
              <p className="font-medium mt-1">{reservation.specialRequests}</p>
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Confirmation ID</p>
              <p className="font-mono font-semibold text-sm">{reservation.id}</p>
            </div>
            <button onClick={handleCopy} className="btn-ghost !px-3 !py-2 text-sm">
              <Copy className="w-4 h-4" /> {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/lookup" className="btn-outline flex-1 justify-center">View My Bookings</Link>
        {reservation.status !== 'cancelled' && (
          <button onClick={handleCancel} className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 font-medium rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
            Cancel Reservation
          </button>
        )}
      </div>
    </div>
  );
}
