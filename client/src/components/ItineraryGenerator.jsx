import React, { useState } from 'react';
import './ItineraryGenerator.css';

export default function ItineraryGenerator({ destination, formData, onBack }) {
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Comprehensive destination database with multiple places
  const destinationPlaces = {
    'Bengaluru': [
      { name: 'Lalbagh Botanical Garden', type: 'Nature', time: '2 hours', description: 'Historic garden with glass house and diverse flora' },
      { name: 'Bengaluru Palace', type: 'Historical', time: '1.5 hours', description: 'Tudor-style palace with royal artifacts' },
      { name: 'Cubbon Park', type: 'Nature', time: '1.5 hours', description: 'Green lung of the city with walking paths' },
      { name: 'Vidhana Soudha', type: 'Architecture', time: '30 mins', description: 'Iconic government building, evening views' },
      { name: 'ISKCON Temple', type: 'Religious', time: '1 hour', description: 'Beautiful Krishna temple with cultural programs' },
      { name: 'Commercial Street', type: 'Shopping', time: '2 hours', description: 'Popular shopping street for clothes and accessories' },
      { name: 'Tipu Sultan Palace', type: 'Historical', time: '1 hour', description: 'Summer palace with Indo-Islamic architecture' },
      { name: 'Wonderla Amusement Park', type: 'Entertainment', time: '5 hours', description: 'Thrilling rides and water park' },
      { name: 'Nandi Hills', type: 'Nature', time: '4 hours', description: 'Hill station with sunrise views and cycling' },
      { name: 'Bannerghatta National Park', type: 'Wildlife', time: '3 hours', description: 'Safari park with tigers, lions and elephants' }
    ],
    'Goa': [
      { name: 'Baga Beach', type: 'Beach', time: '3 hours', description: 'Popular beach with water sports, shacks and nightlife' },
      { name: 'Fort Aguada', type: 'Historical', time: '1.5 hours', description: '17th-century Portuguese fort with lighthouse and sea views' },
      { name: 'Basilica of Bom Jesus', type: 'Religious', time: '1 hour', description: 'UNESCO site holding St. Francis Xavier relics' },
      { name: 'Dudhsagar Falls', type: 'Nature', time: '5 hours', description: 'Four-tiered waterfall trek through jungle' },
      { name: 'Anjuna Flea Market', type: 'Shopping', time: '2 hours', description: 'Wednesday market with handicrafts, clothes, jewelry' },
      { name: 'Calangute Beach', type: 'Beach', time: '2 hours', description: 'Queen of Beaches with water sports' },
      { name: 'Chapora Fort', type: 'Historical', time: '1 hour', description: 'Dil Chahta Hai fort with sunset views' },
      { name: 'Spice Plantation', type: 'Nature', time: '3 hours', description: 'Guided tour with traditional Goan lunch' },
      { name: 'Palolem Beach', type: 'Beach', time: '2 hours', description: 'Crescent beach perfect for swimming' },
      { name: 'Dolphin Watching', type: 'Adventure', time: '2 hours', description: 'Boat trip to spot dolphins' },
      { name: 'Old Goa Churches', type: 'Religious', time: '2 hours', description: 'Portuguese colonial churches tour' },
      { name: 'Reis Magos Fort', type: 'Historical', time: '1 hour', description: 'Fort with art gallery and river views' }
    ],
    'Manali': [
      { name: 'Rohtang Pass', type: 'Adventure', time: '6 hours', description: 'Snow-covered pass at 3,978m with skiing and snowboarding' },
      { name: 'Solang Valley', type: 'Adventure', time: '4 hours', description: 'Paragliding, zorbing, cable car and ropeway' },
      { name: 'Hidimba Devi Temple', type: 'Religious', time: '1 hour', description: 'Ancient wooden temple in cedar forest' },
      { name: 'Old Manali Village', type: 'Cultural', time: '3 hours', description: 'Hippie cafes, live music, and riverside walks' },
      { name: 'Manu Temple', type: 'Religious', time: '1 hour', description: 'Only temple dedicated to Sage Manu' },
      { name: 'Jogini Falls Trek', type: 'Nature', time: '3 hours', description: '3km trek to beautiful waterfall' },
      { name: 'Vashisht Hot Springs', type: 'Nature', time: '1.5 hours', description: 'Natural sulfur springs with temple' },
      { name: 'Mall Road Shopping', type: 'Shopping', time: '2 hours', description: 'Woolens, handicrafts and local food' },
      { name: 'Naggar Castle', type: 'Historical', time: '2 hours', description: 'Heritage hotel with art gallery' },
      { name: 'Gulaba', type: 'Nature', time: '3 hours', description: 'Snow point with scenic mountain views' }
    ],
    'Jaipur': [
      { name: 'Amber Fort', type: 'Historical', time: '3 hours', description: 'Hilltop fort with elephant rides and mirror palace' },
      { name: 'City Palace', type: 'Historical', time: '2 hours', description: 'Royal residence with museums and courtyards' },
      { name: 'Hawa Mahal', type: 'Historical', time: '1 hour', description: 'Palace of Winds with 953 windows' },
      { name: 'Jantar Mantar', type: 'Historical', time: '1.5 hours', description: 'UNESCO astronomical observatory' },
      { name: 'Jal Mahal', type: 'Architecture', time: '30 mins', description: 'Water palace in Man Sagar Lake' },
      { name: 'Nahargarh Fort', type: 'Historical', time: '2 hours', description: 'Tiger Fort with sunset city views' },
      { name: 'Albert Hall Museum', type: 'Cultural', time: '1.5 hours', description: 'Indo-Saracenic architecture with Egyptian mummy' },
      { name: 'Jaigarh Fort', type: 'Historical', time: '2 hours', description: 'Victory Fort with world\'s largest cannon' },
      { name: 'Bapu Bazaar', type: 'Shopping', time: '2 hours', description: 'Textiles, juttis, handicrafts shopping' },
      { name: 'Chokhi Dhani', type: 'Cultural', time: '4 hours', description: 'Rajasthani village with folk dances and dinner' }
    ],
    'Kerala': [
      { name: 'Alleppey Backwaters', type: 'Nature', time: 'Full day', description: 'Houseboat cruise through palm-fringed canals' },
      { name: 'Munnar Tea Gardens', type: 'Nature', time: '4 hours', description: 'Tea plantations with factory tours' },
      { name: 'Periyar Wildlife Sanctuary', type: 'Wildlife', time: '5 hours', description: 'Boat safari and jungle trek' },
      { name: 'Fort Kochi', type: 'Historical', time: '3 hours', description: 'Chinese fishing nets and colonial buildings' },
      { name: 'Athirapally Falls', type: 'Nature', time: '3 hours', description: '80 feet waterfall through rainforest' },
      { name: 'Varkala Beach', type: 'Beach', time: '2 hours', description: 'Cliff beach with natural springs' },
      { name: 'Kumarakom Bird Sanctuary', type: 'Nature', time: '2 hours', description: 'Migratory birds and wetlands' },
      { name: 'Kathakali Performance', type: 'Cultural', time: '2 hours', description: 'Traditional dance drama show' },
      { name: 'Mattancherry Palace', type: 'Historical', time: '1 hour', description: 'Dutch Palace with murals' },
      { name: 'Kovalam Beach', type: 'Beach', time: '2 hours', description: 'Lighthouse beach with Ayurvedic spas' }
    ]
  };

  // Get places or use defaults
  const getPlacesForDestination = (dest) => {
    const destKey = Object.keys(destinationPlaces).find(
      key => key.toLowerCase() === dest.toLowerCase()
    );
    return destKey ? destinationPlaces[destKey] : [
      { name: 'City Center', type: 'Cultural', time: '2 hours', description: 'Explore downtown area' },
      { name: 'Local Market', type: 'Shopping', time: '2 hours', description: 'Traditional bazaar' },
      { name: 'Historical Site', type: 'Historical', time: '2 hours', description: 'Famous monument' },
      { name: 'Nature Park', type: 'Nature', time: '2 hours', description: 'Green spaces' },
      { name: 'Cultural Center', type: 'Cultural', time: '2 hours', description: 'Museums and galleries' }
    ];
  };

  const calculateDuration = (fromDate, toDate) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDateForDay = (startDate, dayNumber) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + (dayNumber - 1));
    return date;
  };

  const generateItinerary = async () => {
    setLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const duration = calculateDuration(formData.fromDate, formData.toDate);
      const allPlaces = getPlacesForDestination(destination);
      
      const mockItinerary = {
        destination: destination,
        fromDate: formData.fromDate,
        toDate: formData.toDate,
        duration: duration,
        budget: formData.budget,
        travelers: formData.travelers,
        travelStyle: formData.travelStyle || 'Standard',
        allPlaces: allPlaces,
        days: generateDays(formData.fromDate, duration, formData.budget, allPlaces)
      };

      setItinerary(mockItinerary);
    } catch (err) {
      setError('Failed to generate itinerary. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateDays = (startDate, duration, totalBudget, allPlaces) => {
    const days = [];
    const dailyBudget = Math.floor(totalBudget / duration);
    let placeIndex = 0;

    for (let i = 1; i <= duration; i++) {
      const currentDate = getDateForDay(startDate, i);
      const dateString = formatDate(currentDate);
      const dayOfWeek = currentDate.toLocaleDateString('en-US', { weekday: 'long' });

      let activities = [];
      let placesToVisit = [];
      
      if (i === 1) {
        // Arrival Day
        activities = [
          { time: '10:00 AM', activity: 'Arrival & Hotel Check-in', description: 'Airport pickup and settle into your hotel', icon: '✈️' },
          { time: '01:00 PM', activity: 'Lunch at Hotel', description: 'Relax and enjoy your first meal', icon: '🍽️' },
          { time: '03:00 PM', activity: 'Rest & Freshen Up', description: 'Recover from journey', icon: '🛏️' },
          { time: '06:00 PM', activity: 'Evening Walk', description: 'Explore nearby area', icon: '🚶' },
          { time: '08:00 PM', activity: 'Welcome Dinner', description: 'Local restaurant experience', icon: '🌙' }
        ];
      } else if (i === duration) {
        // Departure Day
        activities = [
          { time: '08:00 AM', activity: 'Breakfast & Check-out', description: 'Pack and prepare for departure', icon: '🧳' },
          { time: '10:00 AM', activity: 'Souvenir Shopping', description: 'Last minute gifts', icon: '🛍️' },
          { time: '12:00 PM', activity: 'Farewell Lunch', description: 'Final taste of local cuisine', icon: '🍴' },
          { time: '02:00 PM', activity: 'Airport Transfer', description: 'Departure - safe journey home!', icon: '✈️' }
        ];
      } else {
        // Exploration Days - 2-4 places per day
        const placesPerDay = Math.min(3, allPlaces.length);
        let currentTime = 9;

        activities.push({ 
          time: '07:30 AM', 
          activity: 'Breakfast', 
          description: 'Start your day with energy', 
          icon: '🍳' 
        });

        for (let j = 0; j < placesPerDay && placeIndex < allPlaces.length; j++) {
          const place = allPlaces[placeIndex];
          placesToVisit.push(place);
          
          const hour = Math.floor(currentTime);
          const mins = Math.floor((currentTime % 1) * 60);
          const timeStr = `${hour.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
          
          activities.push({
            time: timeStr,
            activity: place.name,
            description: place.description,
            duration: place.time,
            type: place.type,
            icon: place.type === 'Beach' ? '🏖️' :
                  place.type === 'Historical' ? '🏛️' :
                  place.type === 'Nature' ? '🌳' :
                  place.type === 'Religious' ? '🛕' :
                  place.type === 'Shopping' ? '🛍️' :
                  place.type === 'Adventure' ? '⛰️' :
                  place.type === 'Cultural' ? '🎭' : '📍'
          });

          const durationHours = parseFloat(place.time) || 2;
          currentTime += durationHours + 0.5;
          placeIndex++;

          // Add lunch after 2 places
          if (j === 1 && currentTime >= 13) {
            activities.push({
              time: '01:00 PM',
              activity: 'Lunch Break',
              description: 'Enjoy local cuisine at nearby restaurant',
              icon: '🍛'
            });
            currentTime = 14.5;
          }
        }

        // Reset place index if we've covered all places
        if (placeIndex >= allPlaces.length) placeIndex = 0;

        activities.push({
          time: '07:00 PM',
          activity: 'Evening Leisure',
          description: 'Free time to explore or relax',
          icon: '🌆'
        });

        activities.push({
          time: '08:30 PM',
          activity: 'Dinner',
          description: 'Try local specialties',
          icon: '🍽️'
        });
      }

      days.push({
        day: i,
        date: dateString,
        dayOfWeek: dayOfWeek,
        fullDate: currentDate.toISOString().split('T')[0],
        title: i === 1 ? `Welcome to ${destination}` : 
               i === duration ? `Goodbye ${destination}` : 
               `Day ${i} - Exploring ${destination}`,
        activities: activities,
        placesToVisit: placesToVisit,
        accommodation: i === duration ? 'Check-out' : 'Hotel Stay',
        estimatedCost: dailyBudget
      });
    }
    return days;
  };

  const handleBookTrip = () => {
    alert(`Booking Confirmed!\n\nDestination: ${destination}\nDates: ${formatDate(itinerary.fromDate)} to ${formatDate(itinerary.toDate)}\nTravelers: ${itinerary.travelers}\nBudget: ₹${itinerary.budget.toLocaleString()}\n\nYou will receive booking details via email.`);
  };

  const downloadItinerary = () => {
    let text = `╔═══════════════════════════════════════════════════════════╗\n`;
    text += `║        TRAVEL ITINERARY - ${destination.toUpperCase()}        ║\n`;
    text += `╚═══════════════════════════════════════════════════════════╝\n\n`;
    text += `📅 Duration: ${itinerary.duration} Days (${itinerary.duration - 1} Nights)\n`;
    text += `📆 Dates: ${formatDate(itinerary.fromDate)} to ${formatDate(itinerary.toDate)}\n`;
    text += `👥 Travelers: ${itinerary.travelers}\n`;
    text += `💰 Budget: ₹${itinerary.budget.toLocaleString()}\n`;
    text += `💵 Daily Average: ₹${Math.floor(itinerary.budget / itinerary.duration).toLocaleString()}\n\n`;
    text += `${'═'.repeat(65)}\n\n`;

    itinerary.days.forEach(day => {
      text += `📍 DAY ${day.day} - ${day.dayOfWeek.toUpperCase()}\n`;
      text += `📅 ${day.date}\n`;
      text += `${day.title}\n`;
      text += `${'-'.repeat(65)}\n\n`;
      
      day.activities.forEach(activity => {
        text += `${activity.icon || '•'} ${activity.time} - ${activity.activity}\n`;
        text += `   ${activity.description}\n`;
        if (activity.duration) text += `   Duration: ${activity.duration}\n`;
        text += `\n`;
      });
      
      text += `🏨 Accommodation: ${day.accommodation}\n`;
      text += `💰 Estimated Cost: ₹${day.estimatedCost.toLocaleString()}\n`;
      text += `\n${'═'.repeat(65)}\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${destination}-Itinerary-${itinerary.duration}Days.txt`;
    a.click();
  };

  // Initial view
  if (!itinerary && !loading) {
    const duration = formData.fromDate && formData.toDate ? 
      calculateDuration(formData.fromDate, formData.toDate) : 0;
    const places = getPlacesForDestination(destination);
    const estimatedPlaces = Math.min(places.length, Math.max((duration - 2) * 3, 0));

    return (
      <div className="itinerary-generator">
        <div className="generator-header">
          <button onClick={onBack} className="back-button">← Back</button>
          <h2>Generate Your {duration}-Day Itinerary</h2>
        </div>

        <div className="trip-summary">
          <h3>📋 Trip Details</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">📍 Destination</span>
              <span className="value">{destination}</span>
            </div>
            <div className="summary-item">
              <span className="label">📅 From</span>
              <span className="value">{formData.fromDate ? formatDate(formData.fromDate) : 'Not set'}</span>
            </div>
            <div className="summary-item">
              <span className="label">📅 To</span>
              <span className="value">{formData.toDate ? formatDate(formData.toDate) : 'Not set'}</span>
            </div>
            <div className="summary-item">
              <span className="label">⏱️ Duration</span>
              <span className="value">{duration} Days</span>
            </div>
            <div className="summary-item">
              <span className="label">💰 Budget</span>
              <span className="value">₹{formData.budget?.toLocaleString()}</span>
            </div>
            <div className="summary-item">
              <span className="label">👥 Travelers</span>
              <span className="value">{formData.travelers}</span>
            </div>
            <div className="summary-item">
              <span className="label">📍 Places</span>
              <span className="value">~{estimatedPlaces} Attractions</span>
            </div>
          </div>
        </div>

        <button onClick={generateItinerary} className="generate-button">
          ✨ Generate Complete {duration}-Day Itinerary
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="itinerary-generator">
        <div className="loading-container">
          <div className="spinner"></div>
          <h3>Creating Your Perfect {calculateDuration(formData.fromDate, formData.toDate)}-Day Plan...</h3>
          <p>Planning multiple places to visit across all days</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="itinerary-generator">
        <div className="error-container">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
          <button onClick={generateItinerary} className="retry-button">Try Again</button>
          <button onClick={onBack} className="back-button">← Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="itinerary-generator">
      <div className="generator-header">
        <button onClick={onBack} className="back-button">← Back</button>
        <h2>{itinerary.duration}-Day Complete Itinerary for {destination}</h2>
      </div>

      <div className="itinerary-overview">
        <div className="overview-card">
          <h3>🗺️ Your Complete Travel Plan</h3>
          <div className="overview-details">
            <p><strong>📍 Destination:</strong> {itinerary.destination}</p>
            <p><strong>📅 Travel Period:</strong> {formatDate(itinerary.fromDate)} to {formatDate(itinerary.toDate)}</p>
            <p><strong>⏱️ Duration:</strong> {itinerary.duration} days ({itinerary.duration - 1} nights)</p>
            <p><strong>👥 Travelers:</strong> {itinerary.travelers} person(s)</p>
            <p><strong>💰 Total Budget:</strong> ₹{itinerary.budget?.toLocaleString()}</p>
            <p><strong>💵 Per Day:</strong> ₹{Math.floor(itinerary.budget / itinerary.duration).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="daily-itinerary">
        {itinerary.days.map((day, index) => (
          <div key={index} className="day-card">
            <div className="day-header">
              <div>
                <h3>Day {day.day}</h3>
                <p className="day-date">{day.dayOfWeek}, {day.date}</p>
              </div>
              <span className="day-cost">₹{day.estimatedCost.toLocaleString()}</span>
            </div>
            
            <h4 className="day-title">{day.title}</h4>

            <div className="activities">
              {day.activities.map((activity, actIndex) => (
                <div key={actIndex} className="activity-item">
                  <div className="activity-time">
                    <span className="time-icon">{activity.icon}</span>
                    <span>{activity.time}</span>
                  </div>
                  <div className="activity-details">
                    <h5>{activity.activity}</h5>
                    <p>{activity.description}</p>
                    {activity.duration && (
                      <span className="duration-badge">⏱️ {activity.duration}</span>
                    )}
                    {activity.type && (
                      <span className="type-badge">{activity.type}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="accommodation">
              🏨 <strong>Accommodation:</strong> {day.accommodation}
            </div>
          </div>
        ))}
      </div>

      <div className="action-buttons">
        <button onClick={handleBookTrip} className="book-button">
          ✅ Book This Trip
        </button>
        <button onClick={generateItinerary} className="regenerate-button">
          🔄 Regenerate
        </button>
        <button onClick={downloadItinerary} className="download-button">
          📥 Download
        </button>
        <button onClick={() => window.print()} className="print-button">
          🖨️ Print
        </button>
      </div>
    </div>
  );
}