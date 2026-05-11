import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { restaurants } from '@/data/seed';
import { Reservation, TimeSlot } from '@/types';
import { CalendarDays, Clock, Users, MapPin, ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { format, addDays, startOfDay, isSameDay, parseISO } from 'date-fns';

const BUFFER_MINUTES = 30;

function generateTimeSlots(open: string, close: string): string[] {
  const slots: string[] = [];
  const [oh, om] = open.split(':').map(Number);
  const [ch, cm] = close.split(':').map(Number);
  let current = oh * 60 + om;
  const end = ch * 60 + cm - 60; // last slot 1hr before close
  while (current <= end) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
    current += 30;
  }
  return slots;
}

function getAvailability(
  restaurantId: string, date: string, timeSlot: string, guests: number,
  reservations: Reservation[], tables: { id: string; capacity: number }[]
): { available: boolean; remainingTables: number } {
  const slotStart = parseInt(timeSlot.split(':')[0]) * 60 + parseInt(timeSlot.split(':')[1]);
  const slotEnd = slotStart + 60 + BUFFER_MINUTES;

  const conflictingReservations = reservations.filter(r =>
    r.restaurantId === restaurantId &&
    r.date === date &&
    r.status !== 'cancelled'
  );

  const occupiedTables = new Set<string>();
  conflictingReservations.forEach(r => {
    const rStart = parseInt(r.timeSlot.split(':')[0]) * 60 + parseInt(r.timeSlot.split(':')[1]);
    const rEnd = rStart + 60 + BUFFER_MINUTES;
    if (slotStart < rEnd && slotEnd > rStart) {
      occupiedTables.add(r.tableId);
    }
  });

  const availableTables = tables.filter(
    t => !occupiedTables.has(t.id) && t.capacity >= guests
  );

  return { available: availableTables.length > 0, remainingTables: availableTables.length };
}

export default function ReservationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { reservations, addReservation, addToast } = useApp();

  const [step, setStep] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [calendarOffset, setCalendarOffset] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const restaurant = restaurants.find(r => r.id === selectedLocation);

  const timeSlots: TimeSlot[] = useMemo(() => {
    if (!restaurant || !selectedDate) return [];
    const slots = generateTimeSlots(restaurant.hours.open, restaurant.hours.close);
    return slots.map(time => {
      const { available, remainingTables } = getAvailability(
        restaurant.id, selectedDate, time, guests, reservations, restaurant.tables
      );
      return { time, available, remainingCapacity: remainingTables };
    });
  }, [restaurant, selectedDate, guests, reservations]);

  const calendarDays = useMemo(() => {
    const start = addDays(startOfDay(new Date()), calendarOffset * 7);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [calendarOffset]);

  const handleSubmit = async () => {
    if (!restaurant || !selectedDate || !selectedTime) return;
    setIsSubmitting(true);

    // Find available table
    const { available } = getAvailability(
      restaurant.id, selectedDate, selectedTime, guests, reservations, restaurant.tables
    );

    if (!available) {
      addToast('This time slot is no longer available. Please choose another.', 'error');
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const availableTable = restaurant.tables
      .filter(t => t.capacity >= guests)
      .find(t => {
        const slotStart = parseInt(selectedTime.split(':')[0]) * 60 + parseInt(selectedTime.split(':')[1]);
        const slotEnd = slotStart + 60 + BUFFER_MINUTES;
        const conflict = reservations.some(r =>
          r.restaurantId === restaurant.id && r.date === selectedDate && r.status !== 'cancelled' && r.tableId === t.id &&
          (() => {
            const rStart = parseInt(r.timeSlot.split(':')[0]) * 60 + parseInt(r.timeSlot.split(':')[1]);
            const rEnd = rStart + 60 + BUFFER_MINUTES;
            return slotStart < rEnd && slotEnd > rStart;
          })()
        );
        return !conflict;
      });

    if (!availableTable) {
      addToast('No suitable table available.', 'error');
      setIsSubmitting(false);
      return;
    }

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      tableId: availableTable.id,
      customerName,
      customerEmail,
      customerPhone,
      date: selectedDate,
      timeSlot: selectedTime,
      guests,
      status: 'confirmed',
      specialRequests: specialRequests || undefined,
      createdAt: new Date().toISOString(),
    };

    addReservation(newReservation);
    addToast('Reservation confirmed! Check your email for details.', 'success');
    setIsSubmitting(false);
    navigate(`/confirmation/${newReservation.id}`);
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="page-container animate-fade-in max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="section-title mb-3">Reserve Your Table</h1>
        <p className="text-gray-600 dark:text-gray-400">Book your dining experience in just a few steps</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
              s <= step ? 'bg-brand-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-500'
            }`}>
              {s < step ? <CheckCircle className="w-4 h-4" /> : s}
            </div>
            {s < 4 && <div className={`w-8 sm:w-16 h-0.5 ${s < step ? 'bg-brand-600' : 'bg-gray-200 dark:bg-gray-800'}`} />}
          </div>
        ))}
      </div>

      <div className="card">
        {/* Step 1: Location & Date */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-serif text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-500" /> Choose Location & Date
            </h2>

            <div>
              <label className="label">Restaurant Location</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {restaurants.map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc.id)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedLocation === loc.id
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{loc.name.replace('Harvest Table — ', '')}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{loc.address}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{loc.hours.open} – {loc.hours.close}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Number of Guests</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-lg font-semibold">−</button>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg min-w-[80px] justify-center">
                  <Users className="w-4 h-4 text-brand-500" />
                  <span className="font-semibold">{guests}</span>
                </div>
                <button onClick={() => setGuests(Math.min(12, guests + 1))} className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-lg font-semibold">+</button>
              </div>
            </div>

            <div>
              <label className="label flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Select Date</label>
              <div className="flex items-center gap-2 mb-3">
                <button onClick={() => setCalendarOffset(Math.max(0, calendarOffset - 1))} disabled={calendarOffset === 0} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 flex-1 text-center">
                  {calendarDays.length > 0 && `${format(calendarDays[0], 'MMM d')} – ${format(calendarDays[6], 'MMM d, yyyy')}`}
                </span>
                <button onClick={() => setCalendarOffset(calendarOffset + 1)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map(day => {
                  const dateStr = format(day, 'yyyy-MM-dd');
                  const isSelected = selectedDate === dateStr;
                  const isToday = isSameDay(day, new Date());
                  return (
                    <button
                      key={dateStr}
                      onClick={() => setSelectedDate(dateStr)}
                      className={`p-3 rounded-lg text-center transition-all ${
                        isSelected
                          ? 'bg-brand-600 text-white shadow-md'
                          : 'hover:bg-brand-50 dark:hover:bg-brand-900/20 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="text-xs font-medium uppercase text-gray-500 dark:text-gray-400 mb-1">{format(day, 'EEE')}</div>
                      <div className={`text-lg font-semibold ${isSelected ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{format(day, 'd')}</div>
                      {isToday && <div className={`text-xs mt-0.5 ${isSelected ? 'text-brand-200' : 'text-brand-500'}`}>Today</div>}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!selectedLocation || !selectedDate}
              className="btn-primary w-full"
            >
              Continue to Time Selection
            </button>
          </div>
        )}

        {/* Step 2: Time Slot */}
        {step === 2 && restaurant && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-500" /> Select Time
              </h2>
              <button onClick={() => setStep(1)} className="text-sm text-brand-600 hover:text-brand-700 font-medium">← Back</button>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {restaurant.name.replace('Harvest Table — ', '')}</span>
              <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4" /> {format(parseISO(selectedDate), 'EEE, MMM d')}</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {guests} guests</span>
            </div>

            {timeSlots.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {timeSlots.map(slot => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`p-3 rounded-lg text-center transition-all ${
                      selectedTime === slot.time
                        ? 'bg-brand-600 text-white shadow-md'
                        : slot.available
                          ? 'border border-gray-200 dark:border-gray-700 hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed line-through'
                    }`}
                  >
                    <div className="text-sm font-semibold">{formatTime(slot.time)}</div>
                    {slot.available && (
                      <div className={`text-xs mt-0.5 ${selectedTime === slot.time ? 'text-brand-200' : 'text-gray-500'}`}>
                        {slot.remainingCapacity} {slot.remainingCapacity === 1 ? 'table' : 'tables'}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                <p>Please select a date first.</p>
              </div>
            )}

            <button
              onClick={() => setStep(3)}
              disabled={!selectedTime}
              className="btn-primary w-full"
            >
              Continue to Details
            </button>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-gray-900 dark:text-white">Your Details</h2>
              <button onClick={() => setStep(2)} className="text-sm text-brand-600 hover:text-brand-700 font-medium">← Back</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name *</label>
                <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} className="input-field" placeholder="John Smith" />
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input type="email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} className="input-field" placeholder="john@example.com" />
              </div>
              <div>
                <label className="label">Phone Number *</label>
                <input type="tel" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} className="input-field" placeholder="(503) 555-0000" />
              </div>
            </div>

            <div>
              <label className="label">Special Requests (optional)</label>
              <textarea value={specialRequests} onChange={e => setSpecialRequests(e.target.value)} className="input-field min-h-[100px]" placeholder="Allergies, celebrations, seating preferences..." />
            </div>

            <button
              onClick={() => setStep(4)}
              disabled={!customerName || !customerEmail || !customerPhone}
              className="btn-primary w-full"
            >
              Review Reservation
            </button>
          </div>
        )}

        {/* Step 4: Review & Confirm */}
        {step === 4 && restaurant && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-gray-900 dark:text-white">Review & Confirm</h2>
              <button onClick={() => setStep(3)} className="text-sm text-brand-600 hover:text-brand-700 font-medium">← Back</button>
            </div>

            <div className="bg-brand-50 dark:bg-brand-900/20 rounded-xl p-6 space-y-3">
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Restaurant</span><span className="font-medium">{restaurant.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Date</span><span className="font-medium">{format(parseISO(selectedDate), 'EEEE, MMMM d, yyyy')}</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Time</span><span className="font-medium">{formatTime(selectedTime)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Guests</span><span className="font-medium">{guests}</span></div>
              <div className="border-t border-brand-200 dark:border-brand-800 pt-3 mt-3">
                <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Name</span><span className="font-medium">{customerName}</span></div>
                <div className="flex justify-between mt-1"><span className="text-gray-600 dark:text-gray-400">Email</span><span className="font-medium">{customerEmail}</span></div>
                <div className="flex justify-between mt-1"><span className="text-gray-600 dark:text-gray-400">Phone</span><span className="font-medium">{customerPhone}</span></div>
              </div>
              {specialRequests && (
                <div className="border-t border-brand-200 dark:border-brand-800 pt-3 mt-3">
                  <span className="text-gray-600 dark:text-gray-400">Special Requests</span>
                  <p className="font-medium mt-1">{specialRequests}</p>
                </div>
              )}
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn-primary w-full text-lg py-4"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Confirming...
                </span>
              ) : (
                'Confirm Reservation'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
