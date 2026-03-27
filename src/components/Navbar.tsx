'use client';

import { useState, useEffect } from 'react';
// ❌ Pehle ye tha: import Link from 'next/navigation';
// ✅ Isse replace karein:
import Link from 'next/link'; 
import { usePathname } from 'next/navigation'; 
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Showroom', href: '/inventory' },
    { name: 'Specialties', href: '/specialties' },
    { name: 'Reserve', href: '/cart' },
  ];

  return (
    <nav className={`
      fixed top-0 w-full z-[100] transition-all duration-500 px-6
      ${isScrolled ? 'py-4' : 'py-10'}
    `}>
      <div className={`
        max-w-7xl mx-auto px-8 py-5 rounded-[2.5rem] flex items-center justify-between
        transition-all duration-700 border
        ${isScrolled 
          ? 'bg-white/80 backdrop-blur-xl border-gray-100 shadow-2xl shadow-gray-200/50' 
          : 'bg-transparent border-transparent'}
      `}>
        
        {/* Logo Section */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="text-2xl font-black italic uppercase tracking-tighter text-black">
            Drive <span className="text-blue-600 group-hover:text-black transition-colors">Select</span>
          </span>
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className={`
                    text-[10px] font-black uppercase tracking-[0.3em] transition-all
                    ${pathname === link.href ? 'text-blue-600' : 'text-gray-400 hover:text-black'}
                  `}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <Link 
            href="/contact"
            className="bg-black text-white px-8 py-4 rounded-2xl text-[9px] font-black uppercase tracking-[0.3em] hover:bg-blue-600 transition-all active:scale-95"
          >
            Private Inquiry
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <MobileMenu />
      </div>
    </nav>
  );
}