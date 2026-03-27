import prisma from '@/lib/prisma';
import CarCard from '../cars/CarCard';
import Link from 'next/link';

export default async function FeaturedCars() {
  /**
   * SERVER-SIDE DATA FETCHING
   * We pull the 3 most expensive cars to establish a 'Premium' first impression.
   */
  const featured = await prisma.car.findMany({
    take: 3,
    orderBy: {
      price: 'desc',
    },
  });

  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
          <div className="max-w-3xl">
            <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.5em] block mb-6">
              The Flagship Selection
            </span>
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.75] italic text-black">
              Current <br /> <span className="text-gray-100">Featured</span>
            </h2>
          </div>
          
          <Link 
            href="/inventory" 
            className="group flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.3em] text-black hover:text-blue-600 transition-all"
          >
            <span>View Full Fleet</span>
            <div className="w-16 h-16 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white group-hover:scale-110 transition-all duration-500">
              <span className="text-2xl">→</span>
            </div>
          </Link>
        </header>

        {/* Featured Grid */}
        {featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {featured.map((car: any) => (
              <CarCard 
                key={car.id}
                id={car.id}
                name={car.name}
                brand={car.brand}
                price={car.price}
                category={car.category}
                image={car.image}
              />
            ))}
          </div>
        ) : (
          /* Empty State Placeholder */
          <div className="py-40 border-2 border-dashed border-gray-100 rounded-[5rem] flex flex-col items-center justify-center">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-300">
              Scanning Vault...
            </p>
          </div>
        )}

        {/* Decorative Footer Strip */}
        <div className="mt-32 flex items-center gap-10">
          <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
          <p className="text-[9px] font-black uppercase tracking-[1.5em] text-gray-200 select-none">
            DRIVE SELECT PERFORMANCE
          </p>
          <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
        </div>
      </div>
    </section>
  );
}