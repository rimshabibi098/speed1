import Link from 'next/link';

export default function CTA() {
  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* The Black Box - Signature Luxury Container */}
        <div className="relative bg-black rounded-[4rem] overflow-hidden p-12 md:p-24 shadow-2xl">
          
          {/* Subtle Background Watermark */}
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <span className="text-[20rem] font-black italic tracking-tighter uppercase leading-none">
              Drive
            </span>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Text Content */}
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.85] mb-8 italic">
                Your <span className="text-blue-600">Next Chapter</span> <br /> 
                Starts at 8,000 RPM.
              </h2>
              <p className="text-gray-400 text-lg font-medium max-w-md mx-auto lg:mx-0 leading-relaxed uppercase tracking-wide">
                From bespoke procurement to global logistics, we handle the details. 
                You handle the road.
              </p>
            </div>

            {/* Action Group */}
            <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
              <Link 
                href="/inventory"
                className="bg-blue-600 text-white px-12 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-white hover:text-black transition-all shadow-xl shadow-blue-900/20 text-center active:scale-95"
              >
                Explore Fleet
              </Link>
              
              <Link 
                href="/contact"
                className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-12 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-white hover:text-black transition-all text-center active:scale-95"
              >
                Private Inquiry
              </Link>
            </div>
          </div>

          {/* Bottom Trust Strip */}
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center lg:justify-start gap-12">
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-blue-500 uppercase tracking-[0.4em] mb-1">Response Time</span>
              <span className="text-white font-bold text-sm uppercase italic tracking-widest">&lt; 2 Hours</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-blue-500 uppercase tracking-[0.4em] mb-1">Global Reach</span>
              <span className="text-white font-bold text-sm uppercase italic tracking-widest">54 Countries</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-blue-500 uppercase tracking-[0.4em] mb-1">Verified Units</span>
              <span className="text-white font-bold text-sm uppercase italic tracking-widest">100% Certified</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}