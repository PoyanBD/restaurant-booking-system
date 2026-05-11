import { Link } from 'react-router-dom';
import { featuredDishes, testimonials, restaurants } from '@/data/seed';
import { ChevronRight, Star, MapPin, Clock, Users, Leaf, ArrowRight, CalendarCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-cream-100 to-sage-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-sm font-medium mb-6 animate-slide-up">
              <Leaf className="w-4 h-4" /> Farm-to-Table Dining
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight mb-6 animate-slide-up">
              Where Every Meal <br />
              <span className="text-brand-600 dark:text-brand-400">Tells a Story</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl leading-relaxed animate-slide-up">
              Experience the finest seasonal cuisine crafted from locally sourced ingredients. 
              Reserve your table at one of our three beautiful Portland locations.
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up">
              <Link to="/reserve" className="btn-primary text-base">
                <CalendarCheck className="w-5 h-5" /> Reserve a Table
              </Link>
              <Link to="/about" className="btn-outline text-base">
                Our Story <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: MapPin, label: 'Locations', value: '3' },
              { icon: Users, label: 'Happy Guests', value: '12K+' },
              { icon: Star, label: 'Avg Rating', value: '4.9' },
              { icon: Clock, label: 'Years Open', value: '8' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-brand-500 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 md:py-24 bg-cream-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Seasonal Favorites</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our menu changes with the seasons, featuring the freshest ingredients from local farms and artisans.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish, i) => (
              <div key={i} className="card hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-5xl mb-4">{dish.image}</div>
                <h3 className="font-serif text-lg font-semibold text-gray-900 dark:text-white mb-2">{dish.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">{dish.desc}</p>
                <span className="text-brand-600 dark:text-brand-400 font-semibold">{dish.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Locations</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Three unique dining experiences across Portland, each with its own character and charm.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {restaurants.map(loc => (
              <div key={loc.id} className="card overflow-hidden !p-0 group hover:shadow-lg transition-all duration-300">
                <div className="h-48 bg-gray-200 dark:bg-gray-800 overflow-hidden">
                  <img src={loc.image} alt={loc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-gray-900 dark:text-white mb-2">{loc.name}</h3>
                  <div className="space-y-1.5 text-sm text-gray-600 dark:text-gray-400">
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-500" /> {loc.address}, {loc.city}</p>
                    <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand-500" /> {loc.hours.open} – {loc.hours.close}</p>
                  </div>
                  <Link to="/reserve" className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors">
                    Reserve Here <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-sage-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">What Our Guests Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic leading-relaxed">"{t.text}"</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-brand-600 dark:bg-brand-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Ready for an Unforgettable Evening?</h2>
          <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
            Book your table today and experience the Harvest Table difference. Seasonal menus, warm hospitality, and memorable moments await.
          </p>
          <Link to="/reserve" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-semibold rounded-lg hover:bg-brand-50 transition-all duration-200 shadow-lg hover:shadow-xl">
            <CalendarCheck className="w-5 h-5" /> Make a Reservation
          </Link>
        </div>
      </section>
    </div>
  );
}
