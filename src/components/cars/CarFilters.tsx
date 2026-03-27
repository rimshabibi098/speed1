'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

const categories = ['All', 'Exotic', 'Luxury', 'SUV', 'Electric', 'Classic'];
const brands = ['All', 'Lamborghini', 'Ferrari', 'Porsche', 'Mercedes', 'BMW'];

export default function CarFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Sync state with URL params
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [activeBrand, setActiveBrand] = useState(searchParams.get('brand') || 'All');

  const updateFilters = (type: 'category' | 'brand', value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === 'All') {
      params.delete(type);
    } else {
      params.set(type, value);
    }

    router.push(`/inventory?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'All');
    setActiveBrand(searchParams.get('brand') || 'All');
  }, [searchParams]);

  return (
    <aside className="space-y-12">
      {/* Category Filter */}
      <div>
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 ml-2">
          Vehicle <span className="text-black italic">Class</span>
        </h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilters('category', cat)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                activeCategory === cat
                  ? 'bg-black text-white border-black shadow-xl shadow-gray-200'
                  : 'bg-white text-gray-400 border-gray-100 hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 ml-2">
          Manufacturer <span className="text-black italic">Selection</span>
        </h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => updateFilters('brand', brand)}
              className={`w-full flex justify-between items-center px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${
                activeBrand === brand
                  ? 'bg-blue-600 text-white translate-x-2'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-black'
              }`}
            >
              {brand}
              <span className={`text-lg ${activeBrand === brand ? 'opacity-100' : 'opacity-0'}`}>
                •
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Reset Utility */}
      <button 
        onClick={() => router.push('/inventory')}
        className="w-full py-5 text-[9px] font-black uppercase tracking-[0.4em] text-gray-300 hover:text-red-500 transition-colors border-t border-gray-100 mt-8"
      >
        Clear All Filters
      </button>
    </aside>
  );
}