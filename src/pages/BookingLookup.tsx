import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { format, parseISO } from 'date-fns';
import { Search, CalendarDays, Clock, Users, MapPin, XCircle } from 'lucide-react';

export default function BookingLookup() {
  const { reservations, updateReservation, addToast } = useApp();
  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<typeof reservations>([]);

  const handleSearch = () => {
    if (!email.trim()) return;
    const found = reservations.filter(r => r.customerEmail.toLowerCase() === email.toLowerCase());
    setResults(found);
    setSearched(true);
  };

  const handleCancel = (id: string) => {
    updateReservation(id, { status: 'cancelled' });
    setResults(prev => prev.map(r => r.id === id ? { ...r, status: 'cancelled' as const } : r));
    addToast('Reservation cancelled.', 'info');
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="page-container animate-fade-in max-w-3xl">
      <div className="text-center mb-10">
        <h1 className="section-title mb-3">Look Up Your Booking</h1>
        <p className="text-gray-600 dark:text-gray-400">Enter the email address used for your reservation</p>
      </div>

      <div className="card mb-8">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              className="input-field !pl-10"
              placeholder="your@email.com"
            />
          </div>
          <button onClick={handleSearch} className="btn-primary">Search</button>
        </div>
      </div>

      {searched && results.length === 0 && (
        <div className="card text-center py-12">
          <Search className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">No Reservations Found</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">We couldn't find any reservations for this email address.</p>
          <Link to="/reserve" className="btn-primary">Make a Reservation</Link>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold">{results.length} Reservation{results.length > 1 ? 's' : ''} Found</h2>
          {results.map(r => (
            <div key={r.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{r.customerName}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ID: {r.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  r.status === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                  r.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                  r.status === 'cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                  'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                }`}>
                  {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-500" /><span>{r.restaurantName.replace('Harvest Table — ', '')}</span></div>
                <div className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-brand-500" /><span>{format(parseISO(r.date), 'MMM d, yyyy')}</span></div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand-500" /><span>{formatTime(r.timeSlot)}</span></div>
                <div className="flex items-center gap-2"><Users className="w-4 h-4 text-brand-500" /><span>{r.guests} guests</span></div>
              </div>
              {r.status !== 'cancelled' && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 flex gap-3">
                  <Link to={`/confirmation/${r.id}`} className="text-sm font-medium text-brand-600 hover:text-brand-700">View Details</Link>
                  <button onClick={() => handleCancel(r.id)} className="text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-1">
                    <XCircle className="w-4 h-4" /> Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
