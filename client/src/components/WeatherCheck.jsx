import React, { useState } from 'react';
import WeatherWidget from './WeatherWidget';

const WeatherCheck = () => {
  const [selectedCity, setSelectedCity] = useState('');

  // Major Indian metro cities
  const popularDestinations = [
    'Mumbai',
    'Bengaluru',
    'Pune',
    'Hyderabad',
    'Chennai',
    'Delhi'
  ];

  return (
    <section className="py-16 px-4 bg-[#F8FAFC]" id="weather-check">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1E293B' }}>
            Check Destination Weather
          </h2>
          <p className="text-lg" style={{ color: '#475569' }}>
            Plan better with real-time weather updates for your weekend getaway
          </p>
        </div>

        {/* City Selection */}
        <div className="mb-8">
          <label className="block text-center text-sm font-medium mb-4" style={{ color: '#1E293B' }}>
            Select a city to check weather:
          </label>
          <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
            {popularDestinations.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedCity === city
                    ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-lg scale-105'
                    : 'bg-white text-[#475569] hover:shadow-md hover:scale-105'
                }`}
                style={{
                  border: selectedCity === city ? 'none' : '2px solid #E2E8F0'
                }}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Weather Widget */}
        {selectedCity && (
          <div className="mt-8">
            <WeatherWidget 
              city={selectedCity} 
              onWeatherLoad={(data) => console.log('Weather loaded:', data)}
            />
          </div>
        )}

        {!selectedCity && (
          <div className="text-center py-12">
            <div className="inline-block bg-white rounded-2xl px-8 py-6 shadow-md border-2 border-[#E2E8F0]">
              <p className="text-lg font-medium mb-2" style={{ color: '#1E293B' }}>
                👆 Select a city above
              </p>
              <p className="text-sm" style={{ color: '#64748B' }}>
                Get current weather information for your starting point
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WeatherCheck;