import React, { useState } from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import FeaturesGrid from './components/FeaturesGrid';
import PlannerForm from './components/PlannerForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import DestinationResults from './components/DestinationResults';
import ItineraryGenerator from './components/ItineraryGenerator';
import WeatherCheck from './components/WeatherCheck';

function App() {
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showItinerary, setShowItinerary] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (data) => {
    console.log('Form submitted with data:', data);
    setFormData(data);
    setShowResults(true);
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleBackToForm = () => {
    setShowResults(false);
    setShowItinerary(false);
    setSelectedDestination(null);
    scrollToSection('planner-form');
  };

  const handleViewItinerary = (destination) => {
    setSelectedDestination(destination);
    setShowItinerary(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {showItinerary && selectedDestination ? (
        <ItineraryGenerator
          destination={selectedDestination}
          formData={formData}
          onBack={() => {
            setShowItinerary(false);
            setSelectedDestination(null);
          }}
        />
      ) : (
        <>
          <nav className="bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.reload()}>
                  <span className="text-2xl">🌅</span>
                  <span className="text-xl font-bold text-[#1E293B]">Weekend Escape</span>
                </div>
                <div className="hidden md:flex space-x-8">
                  <button onClick={() => scrollToSection('destinations')} className="text-[#475569] hover:text-[#0F766E] transition-colors duration-300">
                    Destinations
                  </button>
                  <button onClick={() => scrollToSection('how-it-works')} className="text-[#475569] hover:text-[#0F766E] transition-colors duration-300">
                    How It Works
                  </button>
                  <button onClick={() => scrollToSection('weather-check')} className="text-[#475569] hover:text-[#0F766E] transition-colors duration-300">
                    Weather
                  </button>
                  <button onClick={() => scrollToSection('reviews')} className="text-[#475569] hover:text-[#0F766E] transition-colors duration-300">
                    Reviews
                  </button>
                </div>
                <button onClick={() => scrollToSection('planner-form')} className="bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white py-2 px-6 rounded-lg font-semibold hover:shadow-xl hover:brightness-110 transition-all duration-300 focus:outline-none focus:ring-[3px] focus:ring-[#0F766E] focus:ring-offset-2">
                  Start Planning
                </button>
              </div>
            </div>
          </nav>

          <Hero scrollToPlanner={() => scrollToSection('planner-form')} />
          
          <div id="planner-form">
            <PlannerForm onSubmit={handleFormSubmit} />
          </div>

          {showResults && formData && (
            <div id="results-section">
              <DestinationResults 
                formData={formData} 
                onBack={handleBackToForm}
                onViewItinerary={handleViewItinerary}
              />
            </div>
          )}

          <div id="how-it-works">
            <HowItWorks />
          </div>

          <div id="destinations">
            <FeaturesGrid />
          </div>

          <div id="weather-check">
            <WeatherCheck />
          </div>

          <div id="reviews">
            <Testimonials />
          </div>

          <section className="py-20 px-4 bg-gradient-to-br from-[#0F766E] to-[#7C3AED]">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready for Your Perfect Weekend?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join 1000+ couples who've discovered their dream getaways
              </p>
              <button 
                onClick={() => scrollToSection('planner-form')} 
                className="bg-gradient-to-br from-[#F59E0B] to-[#FCD34D] text-[#1E293B] py-4 px-10 rounded-lg font-bold text-lg hover:shadow-2xl hover:brightness-110 transition-all duration-300 focus:outline-none focus:ring-[3px] focus:ring-[#F59E0B] focus:ring-offset-2"
              >
                Start Planning Now - It's Free
              </button>
            </div>
          </section>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;