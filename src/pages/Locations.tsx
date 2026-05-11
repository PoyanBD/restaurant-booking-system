import { Link } from 'react-router-dom';
import { restaurants } from '@/data/seed';
import { MapPin, Clock, Phone, ArrowRight, Users } from 'lucide-react';

export default function Locations() {
  return (
    <div className="page-container animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="section-title mb-3">Our Locations</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Three unique dining experiences across Portland. Each location has its own ambiance, 
          specialty menus, and charm.
        </p>
      </div>

      <div className="space-y-8">
        {restaurants.map(loc => (
          <div key={loc.id} className="card !p-0 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto bg-gray-200 dark:bg-gray-800">
                <img src={loc.image} alt={loc.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <h2 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-4">{loc.name}</h2>
                <div className="space-y-3 mb-6">
                  <p className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
                    <span>{loc.address}, {loc.city}</span>
                  </p>
                  <p className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <Clock className="w-5 h-5 text-brand-500 shrink-0" />
                    <span>Open daily {loc.hours.open} – {loc.hours.close}</span>
                  </p>
                  <p className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <Phone className="w-5 h-5 text-brand-500 shrink-0" />
                    <span>{loc.phone}</span>
                  </p>
                  <p className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <Users className="w-5 h-5 text-brand-500 shrink-0" />
                    <span>{loc.tables.length} tables · Up to {Math.max(...loc.tables.map(t => t.capacity))} guests</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {Array.from(new Set(loc.tables.map(t => t.location))).map(area => (
                    <span key={area} className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-xs font-medium capitalize">
                      {area}
                    </span>
                  ))}
                </div>
                <Link to={`/reserve?location=${loc.id}`} className="btn-primary w-fit">
                  Reserve at This Location <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
