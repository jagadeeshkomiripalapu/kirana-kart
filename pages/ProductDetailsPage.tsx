import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { CartItem } from '../types';
import { Minus, Plus, ShoppingCart, Tag, Weight, CheckCircle2 } from 'lucide-react';

const ProductDetailsPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { products, addToCart, currentUser } = useAppContext();
  const navigate = useNavigate();

  const product = useMemo(() => products.find(p => p.id === productId), [products, productId]);
  
  if (!product) return <div className="p-10 text-center">Product not found</div>;

  const [selectedBrand, setSelectedBrand] = useState(product.brands[0]);
  const [selectedUnit, setSelectedUnit] = useState(product.availableUnits[0]);
  const [quantity, setQuantity] = useState(1);

  // Direct lookup for price from the matrix
  const currentPrice = useMemo(() => {
    return product.unitPrices?.[selectedBrand.id]?.[selectedUnit] || 0;
  }, [product, selectedBrand, selectedUnit]);

  const totalPrice = currentPrice * quantity;

  // Favor brand-specific image if it exists
  const activeImage = useMemo(() => {
    return selectedBrand.image || product.image;
  }, [product, selectedBrand]);

  const handleAddToCart = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    const item: CartItem = {
      ...product,
      quantity,
      selectedBrandId: selectedBrand.id,
      selectedBrandName: selectedBrand.name,
      selectedUnit,
      calculatedPrice: currentPrice
    };

    addToCart(item);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        <div className="h-64 bg-gray-50 flex items-center justify-center relative">
          {activeImage ? (
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-7xl font-black text-green-200">{product.name.charAt(0)}</span>
          )}
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-green-600 font-black text-xs shadow-sm uppercase tracking-widest border border-green-100">
            {product.category}
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <h1 className="text-3xl font-black text-gray-800">{product.name}</h1>
            <p className="text-gray-400 text-sm font-medium">Premium quality essentials</p>
          </div>
          
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1">
              <Tag size={12} className="text-green-500" /> Choose Brand
            </label>
            <div className="grid grid-cols-1 gap-2">
              {product.brands.map(brand => (
                <button
                  key={brand.id}
                  onClick={() => { setSelectedBrand(brand); setQuantity(1); }}
                  className={`relative p-4 rounded-2xl text-left border-2 transition-all flex items-center justify-between ${
                    selectedBrand.id === brand.id 
                      ? 'bg-green-50 border-green-500 text-green-800' 
                      : 'bg-white border-gray-100 text-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {brand.image && <img src={brand.image} className="w-8 h-8 rounded-lg object-cover" />}
                    <span className="font-black text-lg">{brand.name}</span>
                  </div>
                  {selectedBrand.id === brand.id && <CheckCircle2 size={20} className="text-green-600" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1">
              <Weight size={12} className="text-green-500" /> Select Unit Weight/Volume
            </label>
            <div className="flex flex-wrap gap-2">
              {product.availableUnits.map(unit => {
                const priceAvailable = !!product.unitPrices?.[selectedBrand.id]?.[unit];
                if (!priceAvailable) return null;
                return (
                  <button
                    key={unit}
                    onClick={() => { setSelectedUnit(unit); setQuantity(1); }}
                    className={`px-5 py-3 rounded-2xl text-sm font-black border-2 transition-all ${
                      selectedUnit === unit 
                        ? 'bg-green-600 border-green-600 text-white shadow-md scale-105' 
                        : 'bg-white border-gray-100 text-gray-500'
                    }`}
                  >
                    {unit}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Payable</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-green-600 tracking-tighter">₹{totalPrice.toFixed(0)}</span>
                <span className="text-xs text-gray-400 font-bold">@ ₹{currentPrice}/ {selectedUnit}</span>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-gray-100 p-2 rounded-3xl">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-600 hover:text-green-600 active:scale-90 transition-all border border-gray-200"
              >
                <Minus size={20} strokeWidth={3} />
              </button>
              <span className="text-2xl font-black w-8 text-center text-gray-800">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-600 hover:text-green-600 active:scale-90 transition-all border border-gray-200"
              >
                <Plus size={20} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={handleAddToCart}
        className="w-full bg-green-600 text-white py-6 rounded-3xl font-black shadow-xl hover:bg-green-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-[2px] text-lg"
      >
        <ShoppingCart size={24} />
        Add to Craft
      </button>
    </div>
  );
};

export default ProductDetailsPage;