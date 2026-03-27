import Link from 'next/link';

// Data for specialized services
const specialties = [
  {
    id: 'spec-01',
    title: 'Bespoke Customization',
    tag: 'Craftsmanship',
    description: 'Tailor your vehicle to your exact identity. From hand-stitched leather interiors to performance-tuned exhaust systems.',
    icon: '⚙️',
  },
  {
    id: 'spec-02',
    title: 'Global Sourcing',
    tag: 'Exclusivity',
    description: 'If it exists, we can find it. Our network spans across Europe and the UAE to bring rare exotic models directly to you.',
    icon: '🌍',
  },
  {
    id: 'spec-03',
    title: 'Ceramic Protection',
    tag: 'Durability',
    description: 'Utilizing aerospace-grade ceramic coating to ensure your car maintains its showroom shine against the elements.',
    icon: '💎',
  },
  {
    id: 'spec-04',
    title: 'Concierge Service',
    tag: 'Convenience',
    description: 'White-glove maintenance. We pick up your vehicle, perform authorized servicing, and return it to your doorstep.',
    icon: '🏎️',
  },
];

export default function SpecialtiesPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Title Section */}
        <header className="max-w-3xl mb-24">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
            Our <span className="text-blue-600">Mastery</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed border-l-8 border-black pl-8">
            At Drive Select, we provide more than just inventory. We offer a suite of 
            exclusive services designed for the most discerning automotive enthusiasts.
          </p>
        </header>

        {/* Specialties Grid */}
        <section className="grid md:grid-cols-2 gap-12">
          {specialties.map((item) => (
            <div 
              key={item.id} 
              className="group relative bg-[#fafafa] p-12 rounded-[3.5rem] border border-transparent hover:border-blue-600 transition-all duration-500 overflow-hidden"
            >
              {/* Floating Aesthetic Icon */}
              <div className="absolute -top-4 -right-4 text-9xl opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                {item.icon}
              </div>

              <div className="relative z-10">
                <span className="inline-block bg-white text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full shadow-sm mb-8">
                  {item.tag}
                </span>
                
                <h2 className="text-4xl font-black text-black mb-6 tracking-tight uppercase italic">
                  {item.title}
                </h2>
                
                <p className="text-gray-500 text-lg leading-loose max-w-md mb-10 font-medium">
                  {item.description}
                </p>

                <div className="flex items-center gap-4 text-black font-black text-xs uppercase tracking-widest group-hover:text-blue-600 transition-colors cursor-pointer">
                  Explore Service <span className="text-2xl">→</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Call to Action Banner */}
        <section className="mt-24 bg-black rounded-[4rem] p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 italic">
              Have a custom <br /> request?
            </h2>
            <p className="text-gray-400 font-medium max-w-md">
              Speak with our specialist team to discuss individual procurement or custom vehicle builds.
            </p>
          </div>
          <Link 
            href="/contact" 
            className="bg-blue-600 text-white px-14 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/30 active:scale-95"
          >
            Consult Our Experts
          </Link>
        </section>

      </div>
    </main>
  );
}