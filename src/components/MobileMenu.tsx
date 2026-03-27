'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu automatically when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock scroll when menu is active
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  const navLinks = [
    { name: 'Showroom', href: '/inventory' },
    { name: 'Specialties', href: '/specialties' },
    { name: 'Reserve', href: '/cart' },
    { name: 'Inquiry', href: '/contact' },
  ];

  return (
    <div className="lg:hidden">
      {/* Trigger Button: Technical Minimalist */}
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-4 group"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">Menu</span>
        <div className="flex flex-col gap-1">
          <div className="w-6 h-[2px] bg-black" />
          <div className="w-4 h-[2px] bg-black self-end" />
        </div>
      </button>

      {/* Full-Screen Overlay */}
      <div className={`
        fixed inset-0 z-[200] bg-black transition-all duration-700 ease-in-out
        ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
      `}>
        
        {/* Top Header: Close Action */}
        <div className="flex justify-between items-center p-8 border-b border-white/5">
          <span className="text-sm font-black italic uppercase text-white tracking-tighter">
            Drive <span className="text-blue-600">Select</span>
          </span>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 hover:text-white transition-colors"
          >
            [ Close ]
          </button>
        </div>

        {/* Vertical Navigation Area */}
        <nav className="flex flex-col justify-center h-[70vh] px-12">
          <ul className="space-y-8">
            {navLinks.map((link, index) => (
              <li key={link.name} className="overflow-hidden">
                <Link 
                  href={link.href}
                  className={`
                    block text-5xl font-black uppercase italic tracking-tighter transition-all duration-500
                    ${pathname === link.href ? 'text-blue-600 translate-x-4' : 'text-white hover:text-blue-600'}
                  `}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Data: Systems Status */}
        <div className="absolute bottom-0 w-full p-12 border-t border-white/5 flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[8px] font-black uppercase text-blue-600 tracking-[0.4em] mb-2">Network Status</p>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Secure Uplink Active</span>
              </div>
            </div>
            <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">
              Ver. 2.0.26
            </p>
          </div>
        </div>

        {/* Background Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none">
          <span className="text-[40vw] font-black italic uppercase leading-none">
            DS
          </span>
        </div>
      </div>
    </div>
  );
}