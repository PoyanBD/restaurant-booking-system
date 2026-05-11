import { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import AdminLayout from '@/components/AdminLayout';
import { restaurants } from '@/data/seed';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { format, subDays } from 'date-fns';

const COLORS = ['#b8833e', '#587a5d', '#6366f1', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const { reservations } = useApp();
  const activeReservations = reservations.filter(r => r.status !== 'cancelled');

  const bookingsByLocation = useMemo(() => {
    return restaurants.map(loc => ({
      name: loc.name.replace('Harvest Table — ', ''),
      bookings: activeReservations.filter(r => r.restaurantId === loc.id).length,
    }));
  }, [activeReservations]);

  const bookingsByHour = useMemo(() => {
    const hours: Record<string, number> = {};
    activeReservations.forEach(r => {
      const h = parseInt(r.timeSlot.split(':')[0]);
      const label = `${h > 12 ? h - 12 : h}${h >= 12 ? 'PM' : 'AM'}`;
      hours[label] = (hours[label] || 0) + 1;
    });
    return Object.entries(hours).map(([name, count]) => ({ name, count })).sort((a, b) => {
      const parse = (n: string) => {
        const num = parseInt(n);
        const pm = n.includes('PM');
        return pm && num !== 12 ? num + 12 : (!pm && num === 12 ? 0 : num);
      };
      return parse(a.name) - parse(b.name);
    });
  }, [activeReservations]);

  const statusDistribution = useMemo(() => {
    const statuses = ['confirmed', 'pending', 'cancelled', 'completed'];
    return statuses.map(s => ({
      name: s.charAt(0).toUpperCase() + s.slice(1),
      value: reservations.filter(r => r.status === s).length,
    })).filter(s => s.value > 0);
  }, [reservations]);

  const dailyTrend = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = subDays(new Date(), i);
      const dateStr = format(d, 'yyyy-MM-dd');
      const count = activeReservations.filter(r => r.date === dateStr).length;
      days.push({ name: format(d, 'EEE'), count });
    }
    return days;
  }, [activeReservations]);

  const avgGuests = useMemo(() => {
    if (activeReservations.length === 0) return 0;
    return (activeReservations.reduce((sum, r) => sum + r.guests, 0) / activeReservations.length).toFixed(1);
  }, [activeReservations]);

  return (
    <AdminLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Insights and performance metrics</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Reservations', value: reservations.length },
            { label: 'Active Bookings', value: activeReservations.length },
            { label: 'Avg Party Size', value: avgGuests },
            { label: 'Cancellation Rate', value: `${reservations.length > 0 ? Math.round((reservations.filter(r => r.status === 'cancelled').length / reservations.length) * 100) : 0}%` },
          ].map(stat => (
            <div key={stat.label} className="card text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bookings by Hour */}
          <div className="card">
            <h3 className="font-semibold mb-4">Bookings by Time Slot</h3>
            {bookingsByHour.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={bookingsByHour}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} className="fill-gray-600 dark:fill-gray-400" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} className="fill-gray-600 dark:fill-gray-400" />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="count" fill="#b8833e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-gray-400">No data</div>
            )}
          </div>

          {/* Status Distribution */}
          <div className="card">
            <h3 className="font-semibold mb-4">Reservation Status</h3>
            {statusDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={statusDistribution} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                    {statusDistribution.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-gray-400">No data</div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Trend */}
          <div className="card">
            <h3 className="font-semibold mb-4">7-Day Booking Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dailyTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} className="fill-gray-600 dark:fill-gray-400" />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} className="fill-gray-600 dark:fill-gray-400" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Line type="monotone" dataKey="count" stroke="#587a5d" strokeWidth={2} dot={{ fill: '#587a5d' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* By Location */}
          <div className="card">
            <h3 className="font-semibold mb-4">Bookings by Location</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={bookingsByLocation} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} className="fill-gray-600 dark:fill-gray-400" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={80} className="fill-gray-600 dark:fill-gray-400" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="bookings" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
