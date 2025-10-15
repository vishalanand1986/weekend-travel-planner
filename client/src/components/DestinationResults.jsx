import React from 'react';
import { MapPin, Clock, Wallet, Star, Sparkles } from 'lucide-react';

export default function DestinationResults({ formData, onBack, onViewItinerary }) {
  const getDestinations = () => {
    const { vibe, budget, from } = formData;
    
    const cityItineraries = {
      Mumbai: {
        beach: [
          {
            name: 'Marine Drive & Girgaum Chowpatty',
            area: 'South Mumbai',
            image: '🌊',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.8,
            price: 15000,
            highlights: ['Sunset Views', 'Street Food', 'Gateway of India', 'Colaba Causeway'],
            description: 'Iconic seafront promenade with stunning sunset views and local street food'
          },
          {
            name: 'Juhu Beach & Versova',
            area: 'Western Suburbs',
            image: '🏖️',
            distance: '20 km from Center',
            duration: '1 Day',
            rating: 4.6,
            price: 20000,
            highlights: ['Juhu Beach', 'Street Food', 'Prithvi Theatre', 'Beach Shacks'],
            description: 'Famous beach with celebrity homes and delicious Mumbai street food'
          },
          {
            name: 'Madh Island Beach Escape',
            area: 'North Mumbai',
            image: '🏝️',
            distance: '35 km from Center',
            duration: '2 Days / 1 Night',
            rating: 4.5,
            price: 25000,
            highlights: ['Beach Resorts', 'Water Sports', 'Aksa Beach', 'Marve Beach'],
            description: 'Peaceful beach resort area away from city chaos'
          }
        ],
        mountains: [
          {
            name: 'Sanjay Gandhi National Park',
            area: 'Borivali',
            image: '🏔️',
            distance: '25 km from Center',
            duration: '1 Day',
            rating: 4.7,
            price: 12000,
            highlights: ['Kanheri Caves', 'Safari', 'Trekking', 'Nature Trails'],
            description: 'Urban national park with ancient Buddhist caves and wildlife'
          },
          {
            name: 'Matheran Hill Station',
            area: 'Near Mumbai',
            image: '⛰️',
            distance: '90 km from Mumbai',
            duration: '2 Days / 1 Night',
            rating: 4.8,
            price: 24000,
            highlights: ['Toy Train', 'Echo Point', 'Panorama Point', 'No Vehicles'],
            description: 'Asia\'s only automobile-free hill station, perfect weekend getaway'
          },
          {
            name: 'Elephanta Caves & Ferry Ride',
            area: 'Elephanta Island',
            image: '🌄',
            distance: '10 km from Gateway',
            duration: '1 Day',
            rating: 4.6,
            price: 18000,
            highlights: ['UNESCO Site', 'Ferry Ride', 'Ancient Caves', 'Sculptures'],
            description: 'Ancient rock-cut cave temples accessible by scenic ferry ride'
          }
        ],
        adventure: [
          {
            name: 'Urban Adventure Trail',
            area: 'Mumbai City',
            image: '🎒',
            distance: 'City Wide',
            duration: '1 Day',
            rating: 4.5,
            price: 16000,
            highlights: ['Slum Tour', 'Food Walk', 'Heritage Walk', 'Local Train Experience'],
            description: 'Experience authentic Mumbai through guided adventures'
          },
          {
            name: 'Imagica Theme Park',
            area: 'Khopoli',
            image: '🎢',
            distance: '75 km from Mumbai',
            duration: '1 Day',
            rating: 4.7,
            price: 22000,
            highlights: ['Roller Coasters', 'Water Park', 'Theme Rides', 'Entertainment'],
            description: 'India\'s premier theme park with thrilling rides'
          },
          {
            name: 'Karnala Bird Sanctuary Trek',
            area: 'Panvel',
            image: '🥾',
            distance: '50 km from Mumbai',
            duration: '1 Day',
            rating: 4.6,
            price: 14000,
            highlights: ['Trekking', 'Bird Watching', 'Fort Trek', 'Nature'],
            description: 'Trek to Karnala Fort with amazing bird watching opportunities'
          }
        ],
        relaxation: [
          {
            name: 'Luxury Spa & Heritage Tour',
            area: 'South Mumbai',
            image: '🧘',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.8,
            price: 28000,
            highlights: ['Spa Treatment', 'Taj Hotel', 'Marine Drive', 'Fine Dining'],
            description: 'Pamper yourselves with luxury spa and heritage experiences'
          },
          {
            name: 'Powai Lake Resort Stay',
            area: 'Powai',
            image: '🌿',
            distance: '20 km from Center',
            duration: '2 Days / 1 Night',
            rating: 4.6,
            price: 26000,
            highlights: ['Lake View', 'Spa', 'Fine Dining', 'Peaceful Ambiance'],
            description: 'Serene lakeside resort experience within the city'
          },
          {
            name: 'Art & Culture Weekend',
            area: 'Bandra & Kala Ghoda',
            image: '🌺',
            distance: '15 km from Center',
            duration: '2 Days',
            rating: 4.7,
            price: 24000,
            highlights: ['Art Galleries', 'Cafes', 'Shopping', 'Theater Shows'],
            description: 'Explore Mumbai\'s art scene and trendy cafes'
          }
        ]
      },
      Pune: {
        beach: [
          {
            name: 'Pavana Lake Water Activities',
            area: 'Lonavala Road',
            image: '🌊',
            distance: '60 km from Pune',
            duration: '1 Day',
            rating: 4.6,
            price: 18000,
            highlights: ['Boating', 'Kayaking', 'Lakeside Camping', 'Scenic Views'],
            description: 'Beautiful lake with water sports and camping facilities'
          },
          {
            name: 'Mulshi Lake & Dam',
            area: 'Mulshi',
            image: '🏖️',
            distance: '45 km from Pune',
            duration: '1 Day',
            rating: 4.7,
            price: 16000,
            highlights: ['Lake Views', 'Boating', 'Tamhini Ghat', 'Photography'],
            description: 'Serene lake surrounded by Sahyadri hills, perfect for relaxation'
          },
          {
            name: 'Khadakwasla Dam & Lake',
            area: 'Khadakwasla',
            image: '🏝️',
            distance: '20 km from Pune',
            duration: '1 Day',
            rating: 4.5,
            price: 14000,
            highlights: ['Boating', 'Sinhagad Fort', 'Local Food', 'Sunset Views'],
            description: 'Popular picnic spot with water activities and nearby fort'
          }
        ],
        mountains: [
          {
            name: 'Sinhagad Fort Trek',
            area: 'Sinhagad',
            image: '🏔️',
            distance: '35 km from Pune',
            duration: '1 Day',
            rating: 4.8,
            price: 12000,
            highlights: ['Historic Fort', 'Trekking', 'Panoramic Views', 'Local Cuisine'],
            description: 'Famous hill fort with rich Maratha history and stunning views'
          },
          {
            name: 'Parvati Hill & Temples',
            area: 'Pune City',
            image: '⛰️',
            distance: 'City Center',
            duration: 'Half Day',
            rating: 4.6,
            price: 8000,
            highlights: ['Ancient Temples', 'City Views', 'Steps Climb', 'Sunset Point'],
            description: 'Historic hilltop temples with panoramic view of Pune city'
          },
          {
            name: 'Rajgad Fort Adventure',
            area: 'Velhe',
            image: '🌄',
            distance: '60 km from Pune',
            duration: '1 Day',
            rating: 4.7,
            price: 15000,
            highlights: ['Fort Trek', 'History', 'Mountain Views', 'Adventure'],
            description: 'Challenging trek to Shivaji Maharaj\'s capital fort'
          }
        ],
        adventure: [
          {
            name: 'Adventure Sports at Della',
            area: 'Lonavala',
            image: '🎒',
            distance: '65 km from Pune',
            duration: '1 Day',
            rating: 4.8,
            price: 25000,
            highlights: ['ATV Rides', 'Flying Fox', 'Zorbing', 'Rappelling'],
            description: 'India\'s longest adventure park with 50+ activities'
          },
          {
            name: 'Cycling & Trekking at Tamhini',
            area: 'Tamhini Ghat',
            image: '🚴',
            distance: '70 km from Pune',
            duration: '1 Day',
            rating: 4.7,
            price: 16000,
            highlights: ['Mountain Biking', 'Waterfalls', 'Ghats', 'Nature'],
            description: 'Scenic cycling route through Western Ghats with waterfalls'
          },
          {
            name: 'Paragliding at Kamshet',
            area: 'Kamshet',
            image: '🪂',
            distance: '45 km from Pune',
            duration: '1 Day',
            rating: 4.9,
            price: 22000,
            highlights: ['Paragliding', 'Aerial Views', 'Professional Training', 'Adventure'],
            description: 'Premier paragliding destination with trained instructors'
          }
        ],
        relaxation: [
          {
            name: 'Osho Ashram & Koregaon Park',
            area: 'Koregaon Park',
            image: '🧘',
            distance: 'City Center',
            duration: '2 Days / 1 Night',
            rating: 4.7,
            price: 20000,
            highlights: ['Meditation', 'Spa', 'Boutique Hotels', 'Cafes'],
            description: 'Peaceful area with meditation centers and trendy cafes'
          },
          {
            name: 'Aga Khan Palace & Gardens',
            area: 'Nagar Road',
            image: '🌿',
            distance: '10 km from Center',
            duration: '1 Day',
            rating: 4.6,
            price: 12000,
            highlights: ['Historic Site', 'Gardens', 'Museum', 'Photography'],
            description: 'Beautiful historic monument with serene gardens'
          },
          {
            name: 'Lavasa Hill Station',
            area: 'Lavasa',
            image: '🌺',
            distance: '60 km from Pune',
            duration: '2 Days / 1 Night',
            rating: 4.5,
            price: 30000,
            highlights: ['Lakeside Resort', 'Italian Architecture', 'Water Sports', 'Spa'],
            description: 'Planned hill city with European charm and luxury resorts'
          }
        ]
      },
      Bangalore: {
        beach: [
          {
            name: 'Kanakapura Lake & Water Sports',
            area: 'Kanakapura',
            image: '🌊',
            distance: '60 km from Bangalore',
            duration: '1 Day',
            rating: 4.5,
            price: 16000,
            highlights: ['Kayaking', 'Camping', 'Coracle Rides', 'Nature'],
            description: 'Adventure water sports on pristine river backwaters'
          },
          {
            name: 'Manchanabele Dam',
            area: 'Manchanabele',
            image: '🏖️',
            distance: '40 km from Bangalore',
            duration: '1 Day',
            rating: 4.6,
            price: 14000,
            highlights: ['Kayaking', 'Boating', 'Camping', 'Bird Watching'],
            description: 'Serene dam with adventure activities and camping'
          },
          {
            name: 'Thottikallu Falls (TK Falls)',
            area: 'Kanakpura Road',
            image: '🏝️',
            distance: '35 km from Bangalore',
            duration: '1 Day',
            rating: 4.7,
            price: 12000,
            highlights: ['Waterfall', 'Trekking', 'Swimming', 'Nature'],
            description: 'Hidden waterfall perfect for a monsoon adventure'
          }
        ],
        mountains: [
          {
            name: 'Nandi Hills Sunrise Trek',
            area: 'Nandi Hills',
            image: '🏔️',
            distance: '60 km from Bangalore',
            duration: '1 Day',
            rating: 4.8,
            price: 15000,
            highlights: ['Sunrise Point', 'Trekking', 'Cycling', 'Tipu\'s Drop'],
            description: 'Famous hill station for sunrise views and cycling'
          },
          {
            name: 'Skandagiri Night Trek',
            area: 'Skandagiri',
            image: '⛰️',
            distance: '70 km from Bangalore',
            duration: '1 Day (Night)',
            rating: 4.9,
            price: 18000,
            highlights: ['Night Trekking', 'Sunrise Views', 'Ancient Fort', 'Adventure'],
            description: 'Thrilling night trek to watch sunrise from hilltop fort'
          },
          {
            name: 'Savandurga Hill Trek',
            area: 'Savandurga',
            image: '🌄',
            distance: '50 km from Bangalore',
            duration: '1 Day',
            rating: 4.7,
            price: 14000,
            highlights: ['Rock Climbing', 'Asia\'s Largest Monolith', 'Temple', 'Trekking'],
            description: 'One of Asia\'s largest monolith rocks for trekking'
          }
        ],
        adventure: [
          {
            name: 'Bungee Jumping & Ziplining',
            area: 'Ozone Adventures',
            image: '🎒',
            distance: 'Near Bangalore',
            duration: '1 Day',
            rating: 4.8,
            price: 22000,
            highlights: ['Bungee Jumping', 'Zipline', 'Giant Swing', 'Adventure'],
            description: 'India\'s highest bungee jumping experience'
          },
          {
            name: 'Ramanagara Rock Climbing',
            area: 'Ramanagara',
            image: '🧗',
            distance: '50 km from Bangalore',
            duration: '1 Day',
            rating: 4.7,
            price: 16000,
            highlights: ['Rock Climbing', 'Rappelling', 'Silk City', 'Sholay Hills'],
            description: 'Famous rock climbing destination (Sholay filming location)'
          },
          {
            name: 'Microlight Flying',
            area: 'Jakkur Aerodrome',
            image: '✈️',
            distance: '20 km from Center',
            duration: 'Half Day',
            rating: 4.9,
            price: 25000,
            highlights: ['Microlight Flight', 'Aerial Views', 'Flying Experience', 'Thrilling'],
            description: 'Experience Bangalore from the sky with microlight flying'
          }
        ],
        relaxation: [
          {
            name: 'Cubbon Park & MG Road',
            area: 'City Center',
            image: '🌿',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.6,
            price: 18000,
            highlights: ['Park Walks', 'Museums', 'Shopping', 'Cafes'],
            description: 'Green urban oasis with museums and shopping'
          },
          {
            name: 'Spa & Wellness Retreat',
            area: 'Whitefield/Indiranagar',
            image: '🧘',
            distance: '15-20 km from Center',
            duration: '2 Days / 1 Night',
            rating: 4.8,
            price: 28000,
            highlights: ['Luxury Spa', 'Yoga', 'Ayurveda', 'Fine Dining'],
            description: 'Pamper yourselves at Bangalore\'s luxury spa resorts'
          },
          {
            name: 'Lalbagh & Bangalore Palace',
            area: 'South Bangalore',
            image: '🌺',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.7,
            price: 15000,
            highlights: ['Botanical Garden', 'Palace', 'Photography', 'History'],
            description: 'Explore heritage sites and beautiful botanical gardens'
          }
        ]
      },
      Delhi: {
        beach: [
          {
            name: 'Adventure Island Water Park',
            area: 'Rohini',
            image: '🌊',
            distance: '25 km from Center',
            duration: '1 Day',
            rating: 4.5,
            price: 16000,
            highlights: ['Water Slides', 'Wave Pool', 'Rides', 'Entertainment'],
            description: 'Delhi\'s premier water and amusement park'
          },
          {
            name: 'Worlds of Wonder',
            area: 'Noida',
            image: '🏖️',
            distance: '30 km from Center',
            duration: '1 Day',
            rating: 4.6,
            price: 18000,
            highlights: ['Water Park', 'Theme Park', 'Rides', 'Entertainment'],
            description: 'Huge amusement and water park complex'
          }
        ],
        mountains: [
          {
            name: 'Ridge & Aravalli Biodiversity Park',
            area: 'Central Delhi',
            image: '🏔️',
            distance: '15 km from Center',
            duration: '1 Day',
            rating: 4.4,
            price: 10000,
            highlights: ['Nature Trails', 'Biodiversity', 'Bird Watching', 'Cycling'],
            description: 'Delhi\'s green lung with Aravalli hills and nature trails'
          },
          {
            name: 'Asola Bhatti Wildlife Sanctuary',
            area: 'South Delhi',
            image: '⛰️',
            distance: '30 km from Center',
            duration: '1 Day',
            rating: 4.6,
            price: 12000,
            highlights: ['Hiking', 'Wildlife', 'Nature', 'Leopard Sightings'],
            description: 'Urban wilderness with hiking trails and wildlife'
          },
          {
            name: 'Surajkund Lake & Hills',
            area: 'Faridabad',
            image: '🌄',
            distance: '25 km from Delhi',
            duration: '1 Day',
            rating: 4.5,
            price: 14000,
            highlights: ['Lake', 'Historic Site', 'Crafts Mela', 'Hills'],
            description: 'Ancient reservoir surrounded by Aravalli hills'
          }
        ],
        adventure: [
          {
            name: 'Fly Boy Air Safari',
            area: 'Narela',
            image: '✈️',
            distance: '40 km from Center',
            duration: 'Half Day',
            rating: 4.8,
            price: 24000,
            highlights: ['Microlight Flying', 'Aerial Views', 'Joy Rides', 'Training'],
            description: 'Experience Delhi from the sky with microlight flying'
          },
          {
            name: 'Smaaash Gaming & VR',
            area: 'Multiple Locations',
            image: '🎮',
            distance: 'City Wide',
            duration: '1 Day',
            rating: 4.7,
            price: 16000,
            highlights: ['VR Games', 'Go-Karting', 'Cricket', 'Entertainment'],
            description: 'India\'s first gaming and sports arena'
          },
          {
            name: 'Old Delhi Heritage Walk',
            area: 'Old Delhi',
            image: '🎒',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.9,
            price: 14000,
            highlights: ['Food Walk', 'Heritage', 'Chandni Chowk', 'Culture'],
            description: 'Explore the rich history and street food of Old Delhi'
          }
        ],
        relaxation: [
          {
            name: 'Lodhi Garden & Khan Market',
            area: 'Central Delhi',
            image: '🌿',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.7,
            price: 18000,
            highlights: ['Historic Gardens', 'Monuments', 'Shopping', 'Cafes'],
            description: 'Beautiful gardens with Mughal-era monuments and trendy shopping'
          },
          {
            name: 'Spa & Luxury Hotel Stay',
            area: 'Connaught Place/Chanakyapuri',
            image: '🧘',
            distance: 'City Center',
            duration: '2 Days / 1 Night',
            rating: 4.8,
            price: 35000,
            highlights: ['Luxury Spa', 'Five-Star Hotels', 'Fine Dining', 'Shopping'],
            description: 'Indulge in Delhi\'s luxury hospitality and spas'
          },
          {
            name: 'Hauz Khas Village Experience',
            area: 'Hauz Khas',
            image: '🌺',
            distance: '15 km from Center',
            duration: '1 Day',
            rating: 4.6,
            price: 20000,
            highlights: ['Art Galleries', 'Cafes', 'Lake', 'Nightlife'],
            description: 'Trendy village with art galleries, cafes, and historic fort'
          }
        ]
      },
      Hyderabad: {
        beach: [
          {
            name: 'Hussain Sagar Lake',
            area: 'City Center',
            image: '🌊',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.6,
            price: 14000,
            highlights: ['Boating', 'Buddha Statue', 'Lumbini Park', 'Musical Fountain'],
            description: 'Heart-shaped lake with iconic Buddha statue and boating'
          },
          {
            name: 'Durgam Cheruvu Lake',
            area: 'Hitech City',
            image: '🏖️',
            distance: '10 km from Center',
            duration: '1 Day',
            rating: 4.5,
            price: 16000,
            highlights: ['Secret Lake', 'Boating', 'Rock Formations', 'Cafe'],
            description: 'Hidden lake surrounded by granite rocks, perfect for picnics'
          },
          {
            name: 'Osman Sagar Lake (Gandipet)',
            area: 'Gandipet',
            image: '🏝️',
            distance: '25 km from Center',
            duration: '1 Day',
            rating: 4.7,
            price: 18000,
            highlights: ['Boating', 'Dam Views', 'Resorts', 'Sunset'],
            description: 'Serene lake with boating facilities and nearby resorts'
          }
        ],
        mountains: [
          {
            name: 'Ananthagiri Hills Trek',
            area: 'Vikarabad',
            image: '🏔️',
            distance: '80 km from Hyderabad',
            duration: '1 Day',
            rating: 4.8,
            price: 15000,
            highlights: ['Trekking', 'Coffee Plantations', 'Waterfalls', 'Caves'],
            description: 'Beautiful hills with coffee estates and ancient caves'
          },
          {
            name: 'Rachakonda Fort Trek',
            area: 'Nalgonda',
            image: '⛰️',
            distance: '60 km from Hyderabad',
            duration: '1 Day',
            rating: 4.6,
            price: 12000,
            highlights: ['Historic Fort', 'Trekking', 'Panoramic Views', 'Photography'],
            description: 'Ancient hilltop fort with stunning views of surrounding area'
          },
          {
            name: 'Yadagirigutta Temple Hills',
            area: 'Yadagirigutta',
            image: '🌄',
            distance: '60 km from Hyderabad',
            duration: '1 Day',
            rating: 4.5,
            price: 10000,
            highlights: ['Temple', 'Hill Views', 'Spiritual', 'Architecture'],
            description: 'Famous hilltop temple with beautiful architecture'
          }
        ],
        adventure: [
          {
            name: 'Escape Water Park',
            area: 'Moghulpura',
            image: '🎢',
            distance: '15 km from Center',
            duration: '1 Day',
            rating: 4.7,
            price: 18000,
            highlights: ['Water Slides', 'Wave Pool', 'Rides', 'Entertainment'],
            description: 'Hyderabad\'s largest water park with exciting rides'
          },
          {
            name: 'Wonderla Amusement Park',
            area: 'Ravirala',
            image: '🎠',
            distance: '30 km from Hyderabad',
            duration: '1 Day',
            rating: 4.8,
            price: 22000,
            highlights: ['Roller Coasters', 'Water Rides', 'Theme Park', 'Entertainment'],
            description: 'Premier amusement park with thrilling rides'
          },
          {
            name: 'Leonia Holistic Resort',
            area: 'Shamirpet',
            image: '🎒',
            distance: '35 km from Hyderabad',
            duration: '2 Days / 1 Night',
            rating: 4.6,
            price: 28000,
            highlights: ['Adventure Sports', 'Spa', 'Water Park', 'Golf'],
            description: 'Integrated resort with adventure activities and relaxation'
          }
        ],
        relaxation: [
          {
            name: 'Charminar & Old City Heritage',
            area: 'Old City',
            image: '🌿',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.9,
            price: 15000,
            highlights: ['Charminar', 'Laad Bazaar', 'Pearls', 'Biryani'],
            description: 'Explore Hyderabad\'s rich heritage and famous biryani'
          },
          {
            name: 'Ramoji Film City',
            area: 'Hayathnagar',
            image: '🎬',
            distance: '35 km from Hyderabad',
            duration: '1 Day',
            rating: 4.8,
            price: 24000,
            highlights: ['Film Sets', 'Shows', 'Gardens', 'Entertainment'],
            description: 'World\'s largest film studio with themed entertainment'
          },
          {
            name: 'Spa & Luxury at Banjara Hills',
            area: 'Banjara Hills',
            image: '🧘',
            distance: 'City Center',
            duration: '2 Days / 1 Night',
            rating: 4.7,
            price: 30000,
            highlights: ['Luxury Hotels', 'Spa', 'Fine Dining', 'Shopping'],
            description: 'Premium hotels and spas in Hyderabad\'s posh area'
          }
        ]
      },
      Chennai: {
        beach: [
          {
            name: 'Marina Beach & Elliot\'s Beach',
            area: 'Chennai Beaches',
            image: '🏖️',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.7,
            price: 14000,
            highlights: ['World\'s 2nd Longest Beach', 'Street Food', 'Sunset', 'Beach Walks'],
            description: 'Iconic urban beaches with vibrant atmosphere and street food'
          },
          {
            name: 'Covelong (Kovalam) Beach',
            area: 'Covelong',
            image: '🌊',
            distance: '40 km from Chennai',
            duration: '1 Day',
            rating: 4.6,
            price: 18000,
            highlights: ['Surfing', 'Beach Resort', 'Water Sports', 'Fishing Village'],
            description: 'Surfing paradise with beach resorts and water activities'
          },
          {
            name: 'Muttukadu Backwaters',
            area: 'Muttukadu',
            image: '🏝️',
            distance: '35 km from Chennai',
            duration: '1 Day',
            rating: 4.5,
            price: 16000,
            highlights: ['Boating', 'Water Skiing', 'Speed Boating', 'Backwaters'],
            description: 'Scenic backwaters with exciting water sports'
          }
        ],
        mountains: [
          {
            name: 'Nagalapuram Trek & Waterfall',
            area: 'Nagalapuram',
            image: '🏔️',
            distance: '80 km from Chennai',
            duration: '1 Day',
            rating: 4.8,
            price: 16000,
            highlights: ['Trekking', 'Waterfall', 'Rock Climbing', 'Adventure'],
            description: 'Popular trekking spot with beautiful waterfall'
          },
          {
            name: 'Yelagiri Hills',
            area: 'Yelagiri',
            image: '⛰️',
            distance: '230 km from Chennai',
            duration: '2 Days / 1 Night',
            rating: 4.6,
            price: 24000,
            highlights: ['Hill Station', 'Paragliding', 'Trekking', 'Pleasant Climate'],
            description: 'Lesser-known hill station perfect for weekend getaway'
          },
          {
            name: 'Vedanthangal Bird Sanctuary',
            area: 'Vedanthangal',
            image: '🌄',
            distance: '85 km from Chennai',
            duration: '1 Day',
            rating: 4.5,
            price: 12000,
            highlights: ['Bird Watching', 'Nature', 'Photography', 'Wetlands'],
            description: 'Asia\'s largest bird sanctuary with migratory birds'
          }
        ],
        adventure: [
          {
            name: 'MGM Dizzee World',
            area: 'ECR',
            image: '🎢',
            distance: '30 km from Chennai',
            duration: '1 Day',
            rating: 4.7,
            price: 18000,
            highlights: ['Theme Park', 'Water Rides', 'Roller Coasters', 'Entertainment'],
            description: 'Chennai\'s largest amusement park with thrilling rides'
          },
          {
            name: 'East Coast Road Cycling',
            area: 'ECR Route',
            image: '🚴',
            distance: 'Along Coast',
            duration: '1 Day',
            rating: 4.6,
            price: 14000,
            highlights: ['Cycling', 'Coastal Views', 'Beach Stops', 'Cafes'],
            description: 'Scenic cycling route along Bay of Bengal coast'
          },
          {
            name: 'DakshinaChitra Heritage',
            area: 'Muttukadu',
            image: '🎒',
            distance: '25 km from Chennai',
            duration: '1 Day',
            rating: 4.8,
            price: 16000,
            highlights: ['Cultural Village', 'Crafts', 'Traditional Houses', 'Museum'],
            description: 'Living museum showcasing South Indian culture and heritage'
          }
        ],
        relaxation: [
          {
            name: 'Mahabalipuram Shore Temple',
            area: 'Mahabalipuram',
            image: '🌿',
            distance: '55 km from Chennai',
            duration: '1 Day',
            rating: 4.9,
            price: 18000,
            highlights: ['UNESCO Site', 'Ancient Temples', 'Rock Sculptures', 'Beach'],
            description: 'World heritage site with magnificent ancient architecture'
          },
          {
            name: 'Spa & Beach Resorts ECR',
            area: 'East Coast Road',
            image: '🧘',
            distance: '20-40 km from Chennai',
            duration: '2 Days / 1 Night',
            rating: 4.7,
            price: 28000,
            highlights: ['Beach Resorts', 'Spa', 'Fine Dining', 'Seafood'],
            description: 'Luxury beach resorts with world-class spa facilities'
          },
          {
            name: 'Kapaleeshwarar Temple & Mylapore',
            area: 'Mylapore',
            image: '🌺',
            distance: 'City Center',
            duration: '1 Day',
            rating: 4.8,
            price: 12000,
            highlights: ['Ancient Temple', 'Traditional Area', 'Filter Coffee', 'Culture'],
            description: 'Spiritual experience at Chennai\'s famous Dravidian temple'
          }
        ]
      }
    };

    const cityPlans = cityItineraries[from];
    
    if (!cityPlans) {
      return [];
    }

    const vibePlans = cityPlans[vibe] || cityPlans.relaxation || [];
    const filteredPlans = vibePlans.filter(plan => plan.price <= budget);
    
    return filteredPlans.slice(0, 3);
  };

  const recommendedPlans = getDestinations();

  return (
    <div className="bg-[#F8FAFC] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">
            ✨ Your Perfect {formData.from} Weekend Options
          </h2>
          <p className="text-xl text-[#475569]">
            Based on your preferences: {formData.from} city • {formData.vibe} vibe • ₹{formData.budget.toLocaleString()} budget • {formData.dateFrom} to {formData.dateTo}
          </p>
          <button
            onClick={onBack}
            className="mt-4 text-[#0F766E] hover:text-[#14B8A6] font-semibold transition-colors"
          >
            ← Modify Search
          </button>
        </div>

        {recommendedPlans.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-[#475569] mb-6">
              No itineraries found within your budget for {formData.from}. Try increasing your budget or selecting a different vibe!
            </p>
            <button
              onClick={onBack}
              className="bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white py-3 px-8 rounded-lg font-semibold hover:shadow-xl hover:brightness-110 transition-all duration-300"
            >
              Adjust Preferences
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendedPlans.map((destination, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-[#E2E8F0] hover:border-[#0F766E]"
              >
                <div className="bg-gradient-to-br from-[#0F766E] to-[#7C3AED] h-48 flex items-center justify-center text-8xl">
                  {destination.image}
                </div>

                <div className="p-6">
                  {index === 0 && (
                    <div className="inline-flex items-center gap-1 bg-[#FCD34D] text-[#1E293B] px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      <Sparkles size={14} />
                      Top Pick
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-[#1E293B] mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-[#475569] mb-4">{destination.area}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <Star className="fill-[#F59E0B] text-[#F59E0B]" size={20} />
                    <span className="font-semibold text-[#1E293B]">{destination.rating}</span>
                    <span className="text-[#64748B] text-sm">(500+ reviews)</span>
                  </div>

                  <p className="text-[#475569] mb-4 text-sm">
                    {destination.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[#475569] text-sm">
                      <MapPin size={16} className="text-[#0F766E]" />
                      <span>{destination.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#475569] text-sm">
                      <Clock size={16} className="text-[#7C3AED]" />
                      <span>{destination.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#475569] text-sm">
                      <Wallet size={16} className="text-[#F59E0B]" />
                      <span className="font-semibold text-[#1E293B]">₹{destination.price.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-[#64748B] mb-2">HIGHLIGHTS</p>
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="bg-[#E2E8F0] text-[#475569] px-2 py-1 rounded text-xs"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onViewItinerary(destination.name)}
                    className="w-full bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] text-white py-3 rounded-lg font-semibold hover:shadow-xl hover:brightness-110 transition-all duration-300 text-center flex items-center justify-center gap-2"
                  >
                    <span>📋</span>
                    View Full Itinerary
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 