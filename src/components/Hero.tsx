import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-white px-6 selection:bg-blue-600 selection:text-white">
      
      {/* Absolute Background Branding - Lower Z-index to ensure no overlap with clicks */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="text-[30vw] font-black italic text-gray-100 uppercase tracking-tighter leading-none translate-y-10 opacity-60">
          Drive
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        
        {/* Top Badge */}
        <div className="inline-block bg-blue-600 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-white mb-12 animate-in fade-in slide-in-from-top-4 duration-1000">
          Est. 2026 • Global Procurement
        </div>

        {/* Main Headline */}
        <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter uppercase italic leading-[0.75] text-black mb-10 animate-in fade-in zoom-in duration-1000 delay-200">
          Select <br /> 
          <span className="text-blue-600">The Elite</span>
        </h1>

        {/* Sub-headline */}
        <p className="max-w-xl mx-auto text-gray-400 font-medium text-sm md:text-xl uppercase tracking-widest leading-relaxed mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          A curated sanctuary for the world&apos;s most <br className="hidden md:block" /> 
          extraordinary automotive masterpieces.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          <Link 
            href="/inventory"
            className="w-full sm:w-auto bg-black text-white px-16 py-7 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue-600 transition-all shadow-2xl shadow-blue-100 active:scale-95"
          >
            Enter Showroom
          </Link>
          
          <Link 
            href="/contact"
            className="w-full sm:w-auto bg-white text-black border-2 border-gray-100 px-16 py-7 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:border-black transition-all active:scale-95"
          >
            Private Inquiry
          </Link>
        </div>

        {/* Scroll Indicator Strip */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 animate-pulse">
          <p className="text-[8px] font-black uppercase tracking-[1em] text-black">Scroll</p>
          <div className="w-[1px] h-16 bg-gradient-to-b from-black to-transparent" />
        </div>
      </div>

      {/* Side "Data" Accents - Pure Aesthetics */}
      <div className="hidden xl:flex absolute left-10 bottom-20 flex-col gap-6 items-start border-l border-gray-100 pl-4">
        <div className="flex flex-col">
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Longitude</span>
          <span className="text-xs font-bold text-black uppercase tabular-nums">51.5074° N</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Altitude</span>
          <span className="text-xs font-bold text-black uppercase tabular-nums">15m MSL</span>
        </div>
      </div>
    </section>
  );
}