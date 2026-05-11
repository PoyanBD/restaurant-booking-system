import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import AdminLayout from '@/components/AdminLayout';
import { restaurants } from '@/data/seed';
import { format, parseISO } from 'date-fns';
import { Search, Filter, CheckCircle, XCircle, Edit3, Trash2, ChevronDown } from 'lucide-react';

export default function ReservationManagement() {
  const { reservations, updateReservation, deleteReservation, addToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterDate, setFilterDate] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editGuests, setEditGuests] = useState(0);

  const filtered = useMemo(() => {
    return reservations.filter(r => {
      if (searchQuery && !r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) && !r.customerEmail.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterStatus !== 'all' && r.status !== filterStatus) return false;
      if (filterLocation !== 'all' && r.restaurantId !== filterLocation) return false;
      if (filterDate && r.date !== filterDate) return false;
      return true;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [reservations, searchQuery, filterStatus, filterLocation, filterDate]);

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const handleConfirm = (id: string) => {
    updateReservation(id, { status: 'confirmed' });
    addToast('Reservation confirmed.', 'success');
  };

  const handleReject = (id: string) => {
    updateReservation(id, { status: 'cancelled' });
    addToast('Reservation cancelled.', 'info');
  };

  const handleDelete = (id: string) => {
    deleteReservation(id);
    addToast('Reservation deleted.', 'warning');
  };

  const handleEditSave = (id: string) => {
    updateReservation(id, { guests: editGuests });
    setEditingId(null);
    addToast('Reservation updated.', 'success');
  };

  return (
    <AdminLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Reservation Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">View, filter, and manage all reservations</p>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input-field !pl-9 !py-2.5 text-sm"
                placeholder="Search by name or email..."
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="input-field !pl-9 !py-2.5 text-sm appearance-none">
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <div className="relative">
              <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="input-field !py-2.5 text-sm appearance-none">
                <option value="all">All Locations</option>
                {restaurants.map(r => <option key={r.id} value={r.id}>{r.name.replace('Harvest Table — ', '')}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} className="input-field !py-2.5 text-sm" />
          </div>
          {(searchQuery || filterStatus !== 'all' || filterLocation !== 'all' || filterDate) && (
            <button
              onClick={() => { setSearchQuery(''); setFilterStatus('all'); setFilterLocation('all'); setFilterDate(''); }}
              className="mt-3 text-sm text-brand-600 hover:text-brand-700 font-medium"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="card !p-0">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">{filtered.length} reservation{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-10 h-10 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No reservations match your filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                    <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Guest</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Location</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date & Time</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Guests</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} className="border-b border-gray-100 dark:border-gray-800/50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-medium">{r.customerName}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{r.customerEmail}</p>
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400 hidden md:table-cell">
                        {r.restaurantName.replace('Harvest Table — ', '')}
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                        <p>{format(parseISO(r.date), 'MMM d, yyyy')}</p>
                        <p className="text-xs">{formatTime(r.timeSlot)}</p>
                      </td>
                      <td className="py-3 px-4">
                        {editingId === r.id ? (
                          <div className="flex items-center gap-2">
                            <input type="number" value={editGuests} onChange={e => setEditGuests(parseInt(e.target.value) || 1)} className="w-16 px-2 py-1 border rounded text-sm" min={1} max={12} />
                            <button onClick={() => handleEditSave(r.id)} className="text-green-600 hover:text-green-700"><CheckCircle className="w-4 h-4" /></button>
                          </div>
                        ) : (
                          <span>{r.guests}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          r.status === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          r.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                          r.status === 'cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1">
                          {r.status === 'pending' && (
                            <button onClick={() => handleConfirm(r.id)} className="p-1.5 rounded-lg text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors" title="Confirm">
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {r.status !== 'cancelled' && (
                            <button onClick={() => handleReject(r.id)} className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Cancel">
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                          <button onClick={() => { setEditingId(r.id); setEditGuests(r.guests); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors" title="Edit">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(r.id)} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
