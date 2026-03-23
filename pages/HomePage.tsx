
import React from 'react';
import { Link } from 'react-router-dom';
import { CategoryType } from '../types';
import { ChevronRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const categories = [
    { 
      type: CategoryType.DAIRY, 
      image: 'https://picsum.photos/seed/dairy/800/400',
      description: 'Fresh milk, butter, and cheese delivered daily.'
    },
    { 
      type: CategoryType.GROCERY, 
      image: 'https://picsum.photos/seed/grocery/800/400',
      description: 'Daily essentials from your local trusted shops.'
    },
    { 
      type: CategoryType.VEGETABLE, 
      image: 'https://picsum.photos/seed/vegetables/800/400',
      description: 'Organic and farm-fresh vegetables from Raitu Bazar.'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Welcome to Kirana Kart</h1>
        <p className="text-gray-500 mt-2">Get fresh essentials delivered from local markets to your doorstep.</p>
      </div>

      <div className="grid gap-6">
        {categories.map((cat) => (
          <Link 
            key={cat.type} 
            to={`/category/${encodeURIComponent(cat.type)}`}
            className="group relative h-48 rounded-2xl overflow-hidden shadow-lg transition-transform hover:scale-[1.02]"
          >
            <img 
              src={cat.image} 
              alt={cat.type} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 w-full flex justify-between items-end text-white">
              <div>
                <h3 className="text-xl font-bold">{cat.type}</h3>
                <p className="text-sm opacity-90 mt-1">{cat.description}</p>
              </div>
              <ChevronRight size={24} className="mb-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
