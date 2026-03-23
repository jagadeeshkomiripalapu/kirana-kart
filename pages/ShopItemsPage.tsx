
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { Info } from 'lucide-react';
import { Product } from '../types';

const ShopItemsPage: React.FC = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const { products, shops } = useAppContext();
  
  const shop = shops.find(s => s.id === shopId);
  const shopItems = products.filter(p => p.shopId === shopId);

  // Added helper function to determine starting price since basePrice is missing from Product type
  const getStartingPrice = (item: Product) => {
    const firstBrandId = item.brands[0]?.id;
    const firstUnit = item.availableUnits[0];
    if (firstBrandId && firstUnit && item.unitPrices[firstBrandId]) {
      return item.unitPrices[firstBrandId][firstUnit];
    }
    return 0;
  };

  if (!shop) return <div className="text-center py-10">Shop not found</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800">{shop.name}</h2>
        <p className="text-gray-500 mt-1">Available Fresh Stock</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {shopItems.length > 0 ? (
          shopItems.map(item => (
            <Link 
              key={item.id} 
              to={`/product/${item.id}`}
              className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 group hover:border-green-300 transition-all active:scale-95"
            >
              <div className="w-full aspect-square bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center text-green-600 font-bold text-xl relative">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                ) : (
                  <span>{item.name.charAt(0)}</span>
                )}
              </div>
              <div className="text-center w-full">
                <h3 className="font-bold text-[10px] text-gray-800 leading-tight line-clamp-2 min-h-[24px]">{item.name}</h3>
                {/* Fixed: Use getStartingPrice instead of undefined basePrice */}
                <p className="text-green-600 font-black text-xs mt-1">₹{getStartingPrice(item)} starting</p>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-3 bg-gray-50 p-10 rounded-2xl text-center text-gray-400">
            <Info size={40} className="mx-auto mb-2 opacity-20" />
            <p>No products listed yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopItemsPage;
