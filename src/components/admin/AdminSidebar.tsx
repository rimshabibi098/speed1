'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { name: 'Overview', href: '/admin/dashboard', icon: '📊' },
  { name: 'Inventory', href: '/admin/inventory', icon: '🏎️' },
  { name: 'Inquiries', href: '/admin/inquiries', icon: '📩' },
  { name: 'Reviews', href: '/admin/reviews', icon: '⭐' },
  { name: 'Security', href: '/admin/change-password', icon: '🔐' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-gray-100 flex flex-col sticky top-0">
      {/* Admin Branding */}
      <div className="p-10">
        <Link href="/admin/dashboard" className="group">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic leading-none text-black">
            Drive <span className="text-blue-600">Admin</span>
          </h2>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-2 group-hover:text-black transition-colors">
            Control Center v6.0
          </p>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow px-6 space-y-2">
        {menuItems.map((item) => {
          // FIX: Changed 'item.item_href' to 'item.href'
          const isActive = pathname === item.href; 
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all group ${
                isActive 
                  ? 'bg-black text-white shadow-xl shadow-gray-200 scale-[1.02]' 
                  : 'text-gray-400 hover:bg-gray-50 hover:text-black'
              }`}
            >
              <span className={`text-lg ${isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer / System Status */}
      <div className="p-8 border-t border-gray-50 mt-auto">
        <div className="bg-gray-50 p-6 rounded-3xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">
              Neon DB Connected
            </span>
          </div>
          <Link 
            href="/" 
            className="block text-center bg-gray-200 text-black py-3 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-red-500 hover:text-white transition-all"
          >
            Exit Terminal
          </Link>
        </div>
      </div>
    </aside>
  );
}