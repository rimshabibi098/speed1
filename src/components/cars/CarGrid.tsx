import CarCard from './CarCard';

// Car interface ko centralized types file se import karna behtar hai
interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  image?: string;
  slug: string; // Slug zaroori hai details page ke liye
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
          {cars.map((car, index) => (
            <div 
              key={car.id} 
              className="animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out fill-mode-backwards"
              // Staggered Animation Logic: Har item 100ms baad load hoga
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* FIX: Pura car object pass karein jaisa humne pehle define kiya tha */}
              <CarCard car={car as any} />
            </div>
          ))}
        </div>
      ) : (
        /* Enhanced Empty State */
        <div className="flex flex-col items-center justify-center py-40 bg-[#fafafa] rounded-[4rem] border-2 border-dashed border-gray-100">
          <div className="text-6xl mb-6 opacity-20 italic font-black text-black select-none">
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
          <div className="h-[2px] flex-grow mx-10 bg-gray-50 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 bg-blue-600 w-1/4 animate-in slide-in-from-left duration-1000" />
          </div>
        </div>
      )}
    </section>
  );
}