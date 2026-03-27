import prisma from '@/lib/prisma';
import Link from 'next/link';
// Import the Car and Inquiry types from your prisma client
import { Car, Inquiry } from '@prisma/client';

export default async function AdminDashboard() {
  /**
   * PARALLEL DATA FETCHING
   * Explicitly typing the Promise.all result to avoid 'any' errors.
   */
  const [carCount, inquiryCount, recentInquiries, recentCars] = await Promise.all([
    prisma.car.count(),
    prisma.inquiry.count(),
    prisma.inquiry.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
    prisma.car.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
  ]);

  // Fixed the 'c' implicitly has 'any' type error by adding : Car
  const stats = [
    { label: 'Total Inventory', value: carCount, href: '/admin/inventory' },
    { label: 'Customer Inquiries', value: inquiryCount, href: '/admin/inquiries' },
    { 
      label: 'Live Exotic Units', 
      value: recentCars.filter((c: Car) => (c as any).category === 'Exotic').length, 
      href: '/exotic' 
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Dashboard Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter italic">
              Admin <span className="text-blue-600">Command</span>
            </h1>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mt-2">
              Management Portal • Neon DB Status: <span className="text-green-500">Online</span>
            </p>
          </div>
          <div className="flex gap-4">
            <Link 
              href="/admin/inventory/new" 
              className="bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all shadow-xl shadow-gray-200"
            >
              + Add New Vehicle
            </Link>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat) => (
            <Link key={stat.label} href={stat.href} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2 group-hover:text-blue-600 transition-colors">
                {stat.label}
              </p>
              <p className="text-5xl font-black text-black tracking-tighter italic">
                {stat.value}
              </p>
            </Link>
          ))}
        </section>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Recent Inquiries List */}
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
            <h2 className="text-xl font-black uppercase tracking-widest mb-8 border-b border-gray-50 pb-4">
              Recent <span className="text-blue-600">Inquiries</span>
            </h2>
            <div className="space-y-6">
              {/* Fixed 'iq' implicitly has 'any' type error */}
              {recentInquiries.map((iq: Inquiry) => (
                <div key={iq.id} className="flex justify-between items-center border-b border-gray-50 pb-4 last:border-0">
                  <div>
                    <p className="font-bold text-black uppercase text-sm tracking-tight">{iq.name}</p>
                    <p className="text-gray-400 text-[10px] font-bold uppercase">{iq.email}</p>
                  </div>
                  <span className="text-[10px] bg-gray-50 px-3 py-1 rounded-full font-bold text-gray-400 italic">
                    {new Date(iq.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Inventory Overview */}
          <div className="bg-black text-white p-10 rounded-[3rem] shadow-2xl">
            <h2 className="text-xl font-black uppercase tracking-widest mb-8 border-b border-white/10 pb-4">
              Inventory <span className="text-blue-400">Update</span>
            </h2>
            <div className="space-y-6">
              {/* Fixed 'car' implicitly has 'any' type error */}
              {recentCars.map((car: Car) => (
                <div key={car.id} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0">
                  <div>
                    <p className="font-bold uppercase text-sm tracking-widest">{(car as any).name || car.model}</p>
                    <p className="text-blue-400 text-[10px] font-black uppercase italic">{car.brand}</p>
                  </div>
                  <p className="font-black text-sm italic">${car.price.toLocaleString()}</p>
                </div>
              ))}
            </div>
            <Link 
              href="/admin/inventory" 
              className="block mt-8 text-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors"
            >
              View Full Inventory List →
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}