import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import AdminLayout from '@/components/AdminLayout';
import { restaurants } from '@/data/seed';
import { Save, Clock, Users, MapPin } from 'lucide-react';

interface RestaurantSettings {
  id: string;
  open: string;
  close: string;
  activeTables: number;
}

export default function SettingsPage() {
  const { addToast } = useApp();
  const [settings, setSettings] = useState<RestaurantSettings[]>(
    restaurants.map(r => ({
      id: r.id,
      open: r.hours.open,
      close: r.hours.close,
      activeTables: r.tables.length,
    }))
  );

  const updateSetting = (id: string, field: keyof RestaurantSettings, value: string | number) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = () => {
    addToast('Settings saved successfully!', 'success');
  };

  return (
    <AdminLayout>
      <div className="animate-fade-in max-w-4xl">
        <div className="mb-8">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage restaurant operating hours and capacity</p>
        </div>

        <div className="space-y-6">
          {settings.map((setting, idx) => {
            const restaurant = restaurants[idx];
            return (
              <div key={setting.id} className="card">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-5 h-5 text-brand-500" />
                  <h2 className="font-serif text-lg font-semibold">{restaurant.name}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="label flex items-center gap-2"><Clock className="w-4 h-4" /> Opening Time</label>
                    <input
                      type="time"
                      value={setting.open}
                      onChange={e => updateSetting(setting.id, 'open', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2"><Clock className="w-4 h-4" /> Closing Time</label>
                    <input
                      type="time"
                      value={setting.close}
                      onChange={e => updateSetting(setting.id, 'close', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2"><Users className="w-4 h-4" /> Active Tables</label>
                    <input
                      type="number"
                      value={setting.activeTables}
                      onChange={e => updateSetting(setting.id, 'activeTables', parseInt(e.target.value) || 0)}
                      className="input-field"
                      min={0}
                      max={restaurant.tables.length}
                    />
                  </div>
                </div>

                {/* Table breakdown */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Table Configuration</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    {restaurant.tables.map(table => (
                      <div key={table.id} className="px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm">
                        <p className="font-medium">{table.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{table.capacity} seats · {table.location}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <button onClick={handleSave} className="btn-primary">
            <Save className="w-4 h-4" /> Save All Settings
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
