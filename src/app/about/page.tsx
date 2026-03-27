import Link from 'next/link';

export default function AboutPage() {
  const milestones = [
    { year: '2018', event: 'Founded in a small private garage with only 3 rare units.' },
    { year: '2021', event: 'Expanded to the Luxury District with our flagship studio.' },
    { year: '2024', event: 'Voted Top Exotic Dealer for Global Sourcing excellence.' },
    { year: '2026', event: 'Launched the Apex Collection for high-tier private collectors.' },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <header className="mb-24">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] mb-10">
            Our <span className="text-blue-600 italic">Heritage</span>
          </h1>
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <p className="text-2xl text-black font-bold leading-tight uppercase tracking-tighter">
              We don't just sell cars. <br /> 
              We curate automotive legends for those who demand the extraordinary.
            </p>
            <p className="text-gray-500 font-medium leading-relaxed">
              Drive Select was born out of a singular obsession: the pursuit of mechanical 
              perfection. Based in the heart of the automotive world, we have spent 
              nearly a decade building a global network of collectors, engineers, and enthusiasts.
            </p>
          </div>
        </header>

        {/* Brand Values Grid */}
        <section className="grid md:grid-cols-3 gap-8 mb-32">
          {[
            { title: 'Integrity', desc: 'Every bolt, every history report, verified by experts.' },
            { title: 'Global Reach', desc: 'Direct access to the European and Middle Eastern markets.' },
            { title: 'Precision', desc: 'White-glove delivery and maintenance as standard.' },
          ].map((val) => (
            <div key={val.title} className="bg-gray-50 p-12 rounded-[3.5rem] border border-gray-100 hover:bg-black hover:text-white transition-all duration-500 group">
              <h3 className="text-2xl font-black uppercase italic mb-4 group-hover:text-blue-600 transition-colors">{val.title}</h3>
              <p className="text-gray-500 group-hover:text-gray-300 font-medium">{val.desc}</p>
            </div>
          ))}
        </section>

        {/* Timeline Section */}
        <section className="mb-32">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-600 mb-16 text-center">The Journey So Far</h2>
          <div className="space-y-12">
            {milestones.map((m) => (
              <div key={m.year} className="flex flex-col md:flex-row gap-8 border-b border-gray-100 pb-12 items-baseline">
                <span className="text-6xl font-black italic text-gray-100 group-hover:text-black transition-colors">{m.year}</span>
                <p className="text-xl font-bold text-black max-w-2xl uppercase tracking-tighter italic">
                  {m.event}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team / Vision Call to Action */}
        <section className="bg-black text-white p-16 md:p-24 rounded-[4rem] flex flex-col md:flex-row justify-between items-center gap-12 shadow-2xl">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none italic">
              Ready to start <br /> your <span className="text-blue-600">Chapter?</span>
            </h2>
            <p className="text-gray-400 font-medium">
              Join the hundreds of owners who trust Drive Select with their automotive legacy. 
              Our specialists are ready to guide your next acquisition.
            </p>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <Link 
              href="/inventory" 
              className="bg-blue-600 text-center text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-900/40"
            >
              Explore Inventory
            </Link>
            <Link 
              href="/contact" 
              className="bg-white text-center text-black px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-gray-200 transition-all active:scale-95"
            >
              Meet The Team
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}