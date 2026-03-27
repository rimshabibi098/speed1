'use client';

import Link from 'next/link';

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
}

export default function CartSummary({ subtotal, itemCount }: CartSummaryProps) {
  // Luxury brands often include a "Documentation Fee" or "Delivery Prep"
  const documentationFee = itemCount > 0 ? 950 : 0;
  const total = subtotal + documentationFee;

  return (
    <div className="bg-black text-white p-12 rounded-[4rem] shadow-2xl sticky top-32">
      <header className="mb-10 border-b border-white/10 pb-8">
        <h2 className="text-3xl font-black uppercase tracking-tighter italic">
          Order <span className="text-blue-500">Manifest</span>
        </h2>
        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.3em] mt-2">
          Secure Reservation Summary
        </p>
      </header>

      {/* Financial Breakdown */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
            Units Selected ({itemCount})
          </span>
          <span className="font-bold italic">${subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
            Documentation & Prep
          </span>
          <span className="font-bold italic">${documentationFee.toLocaleString()}</span>
        </div>

        {/* Total Divider */}
        <div className="pt-6 border-t border-white/10 mt-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[8px] font-black uppercase text-blue-500 tracking-[0.4em] mb-1">
                Total Commitment
              </p>
              <p className="text-4xl font-black italic tracking-tighter">
                ${total.toLocaleString()}
              </p>
            </div>
            <span className="text-[9px] font-black text-gray-500 uppercase pb-1">USD</span>
          </div>
        </div>
      </div>

      {/* Security & Trust Note */}
      <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/5">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <p className="text-[9px] font-black uppercase tracking-widest">Encrypted Checkout</p>
        </div>
        <p className="text-[9px] text-gray-500 font-medium leading-relaxed">
          Your reservation secures the vehicle for 48 hours. A specialist will contact 
          you to finalize procurement and logistics.
        </p>
      </div>

      {/* Action Button */}
      <Link 
        href="/checkout"
        className={`w-full mt-10 flex items-center justify-center bg-blue-600 text-white py-7 rounded-2xl font-black uppercase tracking-[0.3em] text-xs hover:bg-white hover:text-black transition-all active:scale-95 shadow-xl shadow-blue-900/20 ${
          itemCount === 0 ? 'opacity-50 pointer-events-none grayscale' : ''
        }`}
      >
        Proceed to Purchase
      </Link>
      
      <Link 
        href="/inventory"
        className="block text-center mt-6 text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
      >
        ← Continue Browsing
      </Link>
    </div>
  );
}