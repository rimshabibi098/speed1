import CarCard from './CarCard';

interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  image?: string;
}

interface CarGridProps {
  cars: Car[];
}

export default function CarGrid({ cars }: CarGridProps) {
  return (
    <section className="w-full">
      {/* Grid Controller */}
      {cars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
          {cars.map((car) => (
            <div 
              key={car.id} 
              className="animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out"
              style={{ animationFillMode: 'backwards' }}
            >
              <CarCard 
                id={car.id}
                name={car.name}
                brand={car.brand}
                price={car.price}
                category={car.category}
                image={car.image}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Enhanced Empty State */
        <div className="flex flex-col items-center justify-center py-40 bg-[#fafafa] rounded-[4rem] border-2 border-dashed border-gray-100">
          <div className="text-6xl mb-6 opacity-20 italic font-black text-black">
            Empty Vault
          </div>
          <h3 className="text-xl font-black uppercase tracking-tighter text-gray-400">
            No vehicles match your current criteria
          </h3>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-300 mt-4">
            Try adjusting your filters or contact our procurement team
          </p>
        </div>
      )}

      {/* Grid Footer Statistics */}
      {cars.length > 0 && (
        <div className="mt-20 pt-10 border-t border-gray-50 flex justify-between items-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">
            Showing {cars.length} Available Units
          </p>
          <div className="h-[2px] flex-grow mx-10 bg-gray-50 relative">
            <div className="absolute inset-y-0 left-0 bg-blue-600 w-1/4" />
          </div>
        </div>
      )}
    </section>
  );
}