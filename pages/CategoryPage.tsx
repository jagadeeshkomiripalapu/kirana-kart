import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { CategoryType } from '../types';
import { ChevronRight, Store, ArrowRight } from 'lucide-react';

const CategoryPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { products, shops } = useAppContext();
  
  const categoryType = type as CategoryType;
  
  if (categoryType === CategoryType.DAIRY) {
    const dairyItems = products.filter(p => p.category === CategoryType.DAIRY);
    
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-gray-800">Fresh Dairy Products</h2>
        <div className="grid gap-4">
          {dairyItems.map(item => (
            <Link 
              key={item.id} 
              to={`/product/${item.id}`}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:border-green-400 transition-all active:scale-95 group"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-black text-green-200">{item.name.charAt(0)}</span>
                )}
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Select Variant & Qty</p>
              </div>
              <div className="bg-green-50 text-green-600 p-2 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-colors">
                <ArrowRight size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const filteredShops = shops.filter(s => s.category === categoryType);
  const title = categoryType === CategoryType.GROCERY ? 'Select Local Shop' : 'Select Market';

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-gray-800">{title}</h2>
      <div className="grid gap-4">
        {filteredShops.map(shop => (
          <Link 
            key={shop.id} 
            to={`/shop/${shop.id}`}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col group hover:border-green-300 transition-all active:scale-[0.98] overflow-hidden"
          >
            <div className="h-32 bg-gray-50 relative">
              {shop.image && <img src={shop.image} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
            </div>
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Store size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{shop.name}</h3>
                  <p className="text-sm text-gray-500 font-medium">Fresh stock delivered daily</p>
                </div>
              </div>
              <ChevronRight size={24} className="text-gray-300 group-hover:text-green-500 transition-colors" />
            </div>
          </Link>
        ))}
        {filteredShops.length === 0 && (
          <div className="py-20 text-center text-gray-300 font-bold uppercase tracking-widest italic border-2 border-dashed rounded-3xl">No shops listed in this category</div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;