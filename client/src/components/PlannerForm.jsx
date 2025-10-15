import { useState } from 'react';
import { MapPin, Calendar, Wallet, Sparkles } from 'lucide-react';

export default function PlannerForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    from: '',
    vibe: '',
    dateFrom: '',
    dateTo: '',
    budget: 30000,
    travelers: 2
  });

  // Only 6 cities
  const cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai'];
  
  const vibes = [
    { icon: '🏖️', label: 'Beach', value: 'beach' },
    { icon: '🏔️', label: 'Mountains', value: 'mountains' },
    { icon: '🌄', label: 'Adventure', value: 'adventure' },
    { icon: '🧘', label: 'Relaxation', value: 'relaxation' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto -mt-20 relative z-30">
      <h2 className="text-3xl font-heading font-bold text-center mb-8 text-darkText">
        Tell Us Your Perfect Weekend
      </h2>

      <form onSubmit={handleSubmit}>
        {/* From City */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
            <MapPin size={20} className="text-primary" />
            Traveling from
          </label>
          <select
            value={formData.from}
            onChange={(e) => setFormData({ ...formData, from: e.target.value })}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition"
            required
          >
            <option value="">Select city</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Date Range - From and To */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Date From */}
          <div>
            <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
              <Calendar size={20} className="text-primary" />
              From Date
            </label>
            <input
              type="date"
              value={formData.dateFrom}
              onChange={(e) => setFormData({ ...formData, dateFrom: e.target.value })}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition"
              required
              min={today}
            />
          </div>

          {/* Date To */}
          <div>
            <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
              <Calendar size={20} className="text-primary" />
              To Date
            </label>
            <input
              type="date"
              value={formData.dateTo}
              onChange={(e) => setFormData({ ...formData, dateTo: e.target.value })}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition"
              required
              min={formData.dateFrom || today}
            />
          </div>
        </div>

        {/* Number of Travelers */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
            <span className="text-primary text-xl">👥</span>
            Number of Travelers
          </label>
          <select
            value={formData.travelers}
            onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) })}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition"
            required
          >
            <option value="1">1 Person</option>
            <option value="2">2 People</option>
            <option value="3">3 People</option>
            <option value="4">4 People</option>
            <option value="5">5 People</option>
            <option value="6">6+ People</option>
          </select>
        </div>

        {/* Vibe Selection */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
            <Sparkles size={20} className="text-primary" />
            What's your vibe?
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {vibes.map(vibe => (
              <button
                key={vibe.value}
                type="button"
                onClick={() => setFormData({ ...formData, vibe: vibe.value })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.vibe === vibe.value
                    ? 'border-primary bg-primary/10 scale-105 shadow-lg'
                    : 'border-gray-200 hover:border-primary/50 hover:shadow-md'
                }`}
              >
                <div className="text-4xl mb-2">{vibe.icon}</div>
                <div className="font-semibold text-darkText">{vibe.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Budget Slider */}
        <div className="mb-8">
          <label className="flex items-center gap-2 text-darkText font-semibold mb-2">
            <Wallet size={20} className="text-primary" />
            Your budget
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="20000"
              max="50000"
              step="5000"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) })}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="text-2xl font-bold text-primary min-w-[80px] text-right">
              ₹{(formData.budget/1000).toFixed(0)}k
            </div>
          </div>
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>₹20k</span>
            <span>₹50k</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl text-lg font-semibold transition-all hover:scale-105 shadow-lg"
        >
          Find My Perfect Getaway →
        </button>
      </form>
    </div>
  );
}