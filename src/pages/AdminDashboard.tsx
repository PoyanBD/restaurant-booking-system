import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import AdminLayout from '@/components/AdminLayout';
import { Calendar, Users, TrendingUp, Clock, ChevronRight } from 'lucide-react';
import { format, parseISO, isAfter, addDays } from 'date-fns';

export default function AdminDashboard() {
  const { reservations } = useApp();

  const stats = useMemo(() => {
    const now = new Date();
    const activeReservations = reservations.filter(r => r.status !== 'cancelled');
    const upcoming = activeReservations.filter(r => isAfter(parseISO(r.date), addDays(now, -1)));
    const today = format(now, 'yyyy-MM-dd');
    const todayReservations = activeReservations.filter(r => r.date === today);

    // Peak hours
    const hourCounts: Record<string, number> = {};
    activeReservations.forEach(r => {
      const hour = r.timeSlot.split(':')[0];
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });
    const peakHour = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0];

    // Occupancy rate (rough estimate)
    const totalSlots = 30 * 10; // 30 days * ~10 tables
    const occupancyRate = Math.min(100, Math.round((activeReservations.length / totalSlots) * 100));

    return {
      totalBookings: activeReservations.length,
      upcomingCount: upcoming.length,
      todayCount: todayReservations.length,
      peakHour: peakHour ? `${parseInt(peakHour[0]) > 12 ? parseInt(peakHour[0]) - 12 : parseInt(peakHour[0])}:00 ${parseInt(peakHour[0]) >= 12 ? 'PM' : 'AM'}` : 'N/A',
      occupancyRate,
    };
  }, [reservations]);

  const recentReservations = useMemo(() => {
    return [...reservations]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);
  }, [reservations]);

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <AdminLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Overview of your restaurant's performance</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Bookings', value: stats.totalBookings, icon: Calendar, color: 'text-brand-600 bg-brand-100 dark:bg-brand-900/30' },
            { label: 'Upcoming', value: stats.upcomingCount, icon: Clock, color: 'text-sage-600 bg-sage-100 dark:bg-sage-900/30' },
            { label: 'Peak Hour', value: stats.peakHour, icon: TrendingUp, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
            { label: 'Occupancy Rate', value: `${stats.occupancyRate}%`, icon: Users, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
          ].map(stat => (
            <div key={stat.label} className="card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Today's Reservations */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold">Today's Reservations</h2>
            <span className="text-sm text-gray-500">{stats.todayCount} bookings</span>
          </div>
          {stats.todayCount === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-10 h-10 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No reservations for today</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Guest</th>
                    <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Time</th>
                    <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Party</th>
                    <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.filter(r => r.date === format(new Date(), 'yyyy-MM-dd') && r.status !== 'cancelled').map(r => (
                    <tr key={r.id} className="border-b border-gray-100 dark:border-gray-800/50 last:border-0">
                      <td className="py-3 font-medium">{r.customerName}</td>
                      <td className="py-3 text-gray-600 dark:text-gray-400">{formatTime(r.timeSlot)}</td>
                      <td className="py-3 text-gray-600 dark:text-gray-400">{r.guests}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          r.status === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Reservations */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold">Recent Reservations</h2>
            <Link to="/admin/reservations" className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Guest</th>
                  <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell">Restaurant</th>
                  <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Date</th>
                  <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Time</th>
                  <th className="text-left py-3 font-medium text-gray-600 dark:text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentReservations.map(r => (
                  <tr key={r.id} className="border-b border-gray-100 dark:border-gray-800/50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="py-3 font-medium">{r.customerName}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">{r.restaurantName.replace('Harvest Table — ', '')}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{format(parseISO(r.date), 'MMM d')}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell">{formatTime(r.timeSlot)}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        r.status === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                        r.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                        r.status === 'cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                        'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
