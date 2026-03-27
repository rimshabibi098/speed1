import Link from 'next/link';

const specialties = [
  {
    id: '01',
    title: 'Global Procurement',
    desc: 'Our specialists navigate international markets to source off-market automotive masterpieces.',
    icon: '🌐',
  },
  {
    id: '02',
    title: 'White-Glove Logistics',
    desc: 'Fully insured, climate-controlled transport from the showroom floor to your private collection.',
    icon: '📦',
  },
  {
    id: '03',
    title: 'Certified Inspection',
    desc: 'Every unit undergoes a 150-point technical verification by master-level technicians.',
    icon: '🛠️',
  },
];

export default function SpecialtiesPreview() {
  return (
    <section className="py-32 px-6 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.5em] block mb-6">
              Exclusive Ecosystem
            </span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.8] italic text-black">
              Bespoke <br /> <span className="text-gray-300">Operations</span>
            </h2>
          </div>
          <p className="text-gray-400 font-medium text-sm uppercase tracking-widest max-w-xs md:text-right">
            Beyond the sale: A comprehensive suite of services for the modern collector.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((item) => (
            <div 
              key={item.id}
              className="group bg-white p-12 rounded-[3.5rem] border border-gray-100 hover:border-blue-600 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-900/5"
            >
              {/* ID & Icon */}
              <div className="flex justify-between items-start mb-12">
                <span className="text-4xl font-black italic text-gray-100 group-hover:text-blue-600 transition-colors duration-500">
                  {item.id}
                </span>
                <span className="text-3xl opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                  {item.icon}
                </span>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-black uppercase tracking-tighter italic text-black mb-4">
                {item.title}
              </h3>
              <p className="text-gray-400 font-medium leading-relaxed mb-10 group-hover:text-gray-600 transition-colors">
                {item.desc}
              </p>

              {/* Subtle Link */}
              <Link 
                href="/specialties" 
                className="inline-block text-[9px] font-black uppercase tracking-[0.3em] text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all"
              >
                Learn Detail
              </Link>
            </div>
          ))}
        </div>

        {/* View All Call to Action */}
        <div className="mt-20 text-center">
          <Link 
            href="/specialties"
            className="inline-block bg-black text-white px-12 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-gray-200"
          >
            Explore All Services
          </Link>
        </div>

      </div>
    </section>
  );
}