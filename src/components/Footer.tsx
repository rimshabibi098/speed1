import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-32 pb-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Upper Section: Brand & Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          
          {/* Brand Identity */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
              Drive <span className="text-blue-600">Select</span>
            </Link>
            <p className="mt-8 text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-xs">
              The world's premier digital sanctuary for rare automotive masterpieces and bespoke procurement.
            </p>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-8">Showroom</h4>
            <ul className="space-y-4">
              {['All Inventory', 'Exotic Units', 'Classic Collection', 'Electric Future'].map((item) => (
                <li key={item}>
                  <Link href="/inventory" className="text-sm font-bold uppercase tracking-tight text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-8">Operations</h4>
            <ul className="space-y-4">
              {['Procurement', 'Logistics', 'Inspection', 'Private Inquiry'].map((item) => (
                <li key={item}>
                  <Link href="/specialties" className="text-sm font-bold uppercase tracking-tight text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Location Status */}
          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white mb-6">Global HQ</h4>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter italic">
              12 Knightsbridge, <br /> London, SW1X 7LY
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Systems Online</span>
            </div>
          </div>
        </div>

        {/* Lower Section: The "Ghost" Branding */}
        <div className="relative border-t border-white/5 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <p className="text-[9px] font-black uppercase tracking-[0.5em] text-gray-600">
              © {currentYear} Drive Select Group. All Rights Reserved.
            </p>
            
            <div className="flex gap-10">
              <Link href="/privacy" className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 hover:text-white transition-colors">Terms</Link>
            </div>
          </div>

          {/* Massive Decorative Watermark */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.02]">
            <span className="text-[25vw] font-black italic uppercase tracking-tighter leading-none whitespace-nowrap">
              Drive Select
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}