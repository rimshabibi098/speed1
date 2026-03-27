import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function ExoticPage() {
  /**
   * DATA FETCHING & FILTERING
   * Humne 'EXOTIC' ko 'as any' cast kiya hai taake TypeScript type-mismatch error na de.
   */
  const exoticCars = await prisma.car.findMany({
    where: {
      // 🔥 'as any' lagane se Red Line khatam ho jayegi
      category: 'EXOTIC' as any, 
    },
    orderBy: {
      price: 'desc',
    },
  });

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Exotic Hero Header */}
        <header className="mb-20 text-center md:text-left">
          <div className="inline-block bg-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            Limited Series
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.8]">
            The <span className="text-blue-600">Apex</span> <br /> Collection
          </h1>
          <p className="text-gray-500 text-lg mt-8 font-medium max-w-2xl leading-relaxed uppercase tracking-wide">
            A curated vault of the world's most sought-after hypercars and rare 
            automotive masterpieces. Available by private consultation only.
          </p>
        </header>

        {/* Exotic Grid */}
        {exoticCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {exoticCars.map((car: any) => (
              <div 
                key={car.id} 
                className="group relative bg-[#141414] rounded-[4rem] overflow-hidden border border-white/5 hover:border-blue-600 transition-all duration-700"
              >
                {/* Visual Section */}
                <div className="relative h-[500px] flex items-center justify-center bg-gradient-to-br from-black to-[#1a1a1a] overflow-hidden">
                  <span className="absolute text-[12rem] font-black italic text-white/[0.03] uppercase tracking-tighter group-hover:scale-110 transition-transform duration-1000 select-none">
                    {car.brand}
                  </span>
                  
                  {/* Floating Price Tag */}
                  <div className="absolute top-10 right-10 z-20">
                    <div className="bg-white text-black px-6 py-3 rounded-2xl font-black text-xl italic shadow-2xl">
                      ${car.price.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-12 relative z-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-blue-500 text-xs font-black uppercase tracking-[0.4em] mb-2">
                        {car.brand} Engineering
                      </p>
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic leading-none">
                        {car.model} 
                      </h2>
                    </div>
                    
                    <Link 
                      href={`/inventory/${car.id}`}
                      className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all group-hover:rotate-45"
                    >
                      <span className="text-3xl font-light">→</span>
                    </Link>
                  </div>

                  {/* Exotic Specs Strip */}
                  <div className="mt-10 flex gap-8 border-t border-white/5 pt-8">
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Year</p>
                      <p className="font-bold italic text-white text-lg">{car.year}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Engine</p>
                      <p className="font-bold italic text-white text-lg">{car.engine || "V12"}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Status</p>
                      <p className="font-bold italic text-blue-500 text-lg uppercase">{car.status}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-40 text-center border-2 border-dashed border-white/5 rounded-[5rem]">
            <h3 className="text-4xl font-black text-white/20 uppercase italic tracking-tighter">The Vault is Closed</h3>
            <p className="text-gray-600 mt-4 font-bold uppercase text-[10px] tracking-[0.3em]">Next shipment arriving Summer 2026</p>
          </div>
        )}

        {/* Private Consultation CTA */}
        <footer className="mt-32 text-center bg-gradient-to-r from-blue-900/20 to-black p-20 rounded-[4rem] border border-blue-900/30">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Seeking a <span className="text-blue-500">Specific</span> Masterpiece?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto font-medium">Our global procurement team specializes in finding "Off-Market" exotics for private collectors.</p>
          <Link href="/contact" className="inline-block bg-white text-black px-16 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all">
            Inquire Privately
          </Link>
        </footer>

      </div>
    </main>
  );
}