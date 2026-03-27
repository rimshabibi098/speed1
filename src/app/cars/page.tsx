import prisma from '@/lib/prisma';
import { Car } from '@/types';
import Link from 'next/link';

export default async function CarsPage() {
  /**
   * SERVER-SIDE DATA FETCHING
   * Prisma 6 handles the connection to Neon DB via the serverless driver.
   */
  const cars = await prisma.car.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              The <span className="text-blue-600">Fleet</span>
            </h1>
            <p className="text-gray-500 text-lg mt-4 font-medium">
              Explore our curated selection of high-performance vehicles, 
              from daily luxury to rare exotic masterpieces.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-gray-100 px-6 py-3 rounded-2xl border border-gray-200">
              <span className="text-[10px] font-black uppercase text-gray-400 block tracking-widest">Total Stock</span>
              <span className="text-2xl font-black">{cars.length} Units</span>
            </div>
          </div>
        </header>

        {/* Inventory Grid */}
        {cars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car: any) => (
              <div 
                key={car.id} 
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all duration-500"
              >
                {/* Visual Placeholder */}
                <div className="relative h-72 bg-gray-900 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <span className="text-white/20 font-black italic text-4xl group-hover:scale-110 transition-transform duration-700 uppercase">
                    {car.brand}
                  </span>
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-6 left-6 z-20">
                    <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                      {car.category}
                    </span>
                  </div>
                </div>

                {/* Car Details */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-black group-hover:text-blue-600 transition-colors">
                        {car.name}
                      </h2>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mt-1">
                        {car.brand} • 2026 Model
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-black">
                        ${car.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Technical Specs Summary */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                      <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Transmission</p>
                      <p className="text-xs font-bold text-gray-800 uppercase">Automatic</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                      <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Fuel Type</p>
                      <p className="text-xs font-bold text-gray-800 uppercase">Hybrid/Petrol</p>
                    </div>
                  </div>

                  {/* Action Link */}
                  <Link 
                    href={`/inventory/${car.id}`}
                    className="block w-full text-center bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-gray-200"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State if no cars found in Neon DB */
          <div className="py-40 text-center bg-gray-50 rounded-[4rem] border-2 border-dashed border-gray-200">
            <h3 className="text-3xl font-black text-gray-300 uppercase italic">Inventory Empty</h3>
            <p className="text-gray-400 mt-2 font-medium">Please check back later or contact support.</p>
          </div>
        )}

      </div>
    </main>
  );
}