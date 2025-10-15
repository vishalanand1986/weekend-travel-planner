import { ArrowRight, Star } from 'lucide-react';

export default function DestinationCarousel() {
  const destinations = [
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
      description: 'Beach bliss, 1 hour from Mumbai',
      budget: '₹25k - 35k',
      rating: 4.8
    },
    {
      name: 'Coorg',
      image: 'https://images.unsplash.com/photo-1598948485421-33a1655d3c18?w=800',
      description: 'Coffee plantations & waterfalls',
      budget: '₹30k - 40k',
      rating: 4.9
    },
    {
      name: 'Udaipur',
      image: 'https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800',
      description: 'City of lakes & palaces',
      budget: '₹35k - 45k',
      rating: 4.7
    },
    {
      name: 'Rishikesh',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      description: 'Adventure & spiritual vibes',
      budget: '₹25k - 35k',
      rating: 4.8
    },
    {
      name: 'Alleppey',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      description: 'Backwaters & houseboats',
      budget: '₹32k - 45k',
      rating: 4.9
    }
  ];

  return (
    <div id="destinations" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-heading font-bold text-center mb-4 text-darkText">
          Trending Weekend Destinations
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Handpicked romantic getaways perfect for couples
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {destinations.slice(0, 3).map((dest, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-64">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold">
                  {dest.budget}
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  {dest.rating}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-darkText">{dest.name}</h3>
                <p className="text-gray-600 mb-4">{dest.description}</p>
                <button className="text-primary font-semibold hover:underline flex items-center gap-1 transition">
                  View Details <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-lg">
            View All Destinations
          </button>
        </div>
      </div>
    </div>
  );
}