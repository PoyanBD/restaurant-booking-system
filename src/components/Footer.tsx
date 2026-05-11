import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, Phone, Mail, Globe, Heart, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="w-6 h-6 text-brand-400" />
              <span className="font-serif text-lg font-bold text-white">Harvest Table</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Farm-to-table dining crafted with passion. Fresh, local, seasonal ingredients in every dish.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg hover:bg-gray-800 transition-colors"><Globe className="w-4 h-4" /></a>
              <a href="#" className="p-2 rounded-lg hover:bg-gray-800 transition-colors"><Heart className="w-4 h-4" /></a>
              <a href="#" className="p-2 rounded-lg hover:bg-gray-800 transition-colors"><MessageCircle className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/locations" className="hover:text-brand-400 transition-colors">Locations</Link></li>
              <li><Link to="/reserve" className="hover:text-brand-400 transition-colors">Reservations</Link></li>
              <li><Link to="/lookup" className="hover:text-brand-400 transition-colors">My Booking</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-400 shrink-0" /> 142 Main Street, Portland, OR</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-400 shrink-0" /> (503) 555-0142</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-400 shrink-0" /> hello@harvesttable.com</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><span>Mon – Thu</span><span>11am – 10pm</span></li>
              <li className="flex justify-between"><span>Fri – Sat</span><span>11am – 11pm</span></li>
              <li className="flex justify-between"><span>Sunday</span><span>10am – 9pm</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">&copy; 2026 Harvest Table. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
