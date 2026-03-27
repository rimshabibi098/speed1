import Link from 'next/link';
import { Suspense } from 'react';
import Hero from '@/components/Hero';
import CarCard from '@/components/cars/CarCard';
import { formatPrice } from '@/lib/utils';

// Mock Data (In production, fetch this from Neon DB via Prisma)
const featuredCars = [
  { id: '1', brand: 'PORSCHE', model: '911 GT3 RS', year: 2024, price: 285000, image: '/gt3rs.jpg', slug: 'porsche-911-gt3-rs' },
  { id: '2', brand: 'FERRARI', model: '296 GTB', year: 2023, price: 342000, image: '/296gtb.jpg', slug: 'ferrari-296-gtb' },
  { id: '3', brand: 'LAMBORGHINI', model: 'HURACAN STO', year: 2024, price: 395000, image: '/sto.jpg', slug: 'lambo-sto' },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* 1. HERO SECTION: High-Impact Entrance */}
      <Hero />

      {/* 2. STATS BAR: Technical Validation */}
      <section className="bg-black py-10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-white">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">Inventory Status</span>
            <span className="text-2xl font-black italic tracking-tighter">LIVE_UPLINK</span>
          </div>
          <div className="flex gap-20">
            {[
              { label: 'Active Listings', val: '42' },
              { label: 'Sourcing Speed', val: '4.2s' },
              { label: 'Global Reach', val: '24/7' }
            ].map((stat) => (
              <div key={stat.label} className="hidden md:block">
                <p className="text-[8px] font-black uppercase text-gray-500 tracking-widest">{stat.label}</p>
                <p className="text-lg font-black italic">{stat.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SHOWROOM: The Grid */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none">
              The <span className="text-blue-600">Selection</span>
            </h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-4">
              Curated precision engineering for the elite.
            </p>
          </div>
          <Link 
            href="/inventory" 
            className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em]"
          >
            Full Catalog 
            <span className="w-12 h-[2px] bg-black group-hover:w-20 group-hover:bg-blue-600 transition-all duration-500" />
          </Link>
        </div>

        {/* Dynamic Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <Suspense fallback={<p>Initializing Terminal...</p>}>
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car as any } />
            ))}
          </Suspense>
        </div>
      </section>

      {/* 4. CALL TO ACTION: The Private Terminal */}
      <section className="bg-gray-50 py-32 px-8 text-center border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1 bg-blue-600 text-white text-[8px] font-black uppercase tracking-widest rounded-full mb-6">
            Secure Inquiry
          </span>
          <h3 className="text-5xl font-black italic uppercase tracking-tighter mb-8">
            Cannot find your <span className="text-blue-600">Target</span>?
          </h3>
          <p className="text-gray-500 font-medium mb-12">
            Our procurement team operates outside standard market listings. 
            Access the private network for off-market acquisitions.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-black text-white px-12 py-6 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-blue-600 transition-all active:scale-95 shadow-2xl shadow-gray-300"
          >
            Open Commission
          </Link>
        </div>
      </section>
    </div>
  );
}