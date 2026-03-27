import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function InventoryPage() {
  /**
   * DATA FETCHING
   * Prisma 6 interacts with Neon DB using the serverless driver.
   * We fetch all cars, ordered by the most recently added.
   */
  const cars = await prisma.car.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Inventory Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] mb-6">
              The <span className="text-blue-600">Collection</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed">
              From rare exotic masterpieces to high-performance daily drivers. 
              Every vehicle is certified, inspected, and ready for the road.
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-100 p-6 rounded-[2rem] min-w-[180px] text-center">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] block mb-1">
              Live Inventory
            </span>
            <span className="text-3xl font-black text-black">
              {cars.length} <span className="text-blue-600 text-lg uppercase italic">Units</span>
            </span>
          </div>
        </header>

        {/* Dynamic Grid Layout */}
        {cars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cars.map((car: any) => (
              <div 
                key={car.id} 
                className="group bg-white rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all duration-500"
              >
                {/* Image Placeholder / Visual Branding */}
                <div className="relative h-80 bg-gray-950 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <span className="text-white/10 font-black italic text-5xl group-hover:scale-125 transition-transform duration-1000 uppercase select-none">
                    {car.brand}
                  </span>
                  
                  {/* Category Tag */}
                  <div className="absolute top-8 left-8 z-20">
                    <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-xl">
                      {car.category}
                    </span>
                  </div>
                </div>

                {/* Technical Details & Pricing */}
                <div className="p-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="space-y-1">
                      <h2 className="text-3xl font-bold tracking-tight text-black group-hover:text-blue-600 transition-colors leading-none">
                        {car.name}
                      </h2>
                      <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.25em]">
                        {car.brand} • Engineered for Excellence
                      </p>
                    </div>
                    <p className="text-2xl font-black text-black">
                      ${car.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Feature Badges */}
                  <div className="flex gap-3 mb-10">
                    <div className="flex-1 bg-gray-50 py-3 rounded-2xl text-center border border-gray-100">
                      <p className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Status</p>
                      <p className="text-xs font-bold text-gray-800 uppercase">Available</p>
                    </div>
                    <div className="flex-1 bg-gray-50 py-3 rounded-2xl text-center border border-gray-100">
                      <p className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Transmission</p>
                      <p className="text-xs font-bold text-gray-800 uppercase">Auto</p>
                    </div>
                  </div>

                  {/* Primary Action */}
                  <Link 
                    href={`/inventory/${car.id}`}
                    className="flex items-center justify-center w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-gray-200"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Database State */
          <div className="py-40 text-center bg-gray-50 rounded-[4rem] border-2 border-dashed border-gray-200">
            <h3 className="text-4xl font-black text-gray-300 uppercase italic tracking-tighter">
              Awaiting New Arrivals
            </h3>
            <p className="text-gray-400 mt-4 font-bold uppercase text-xs tracking-widest">
              Please refresh or check back shortly.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}