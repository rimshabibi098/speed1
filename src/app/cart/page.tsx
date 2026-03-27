import prisma from '@/lib/prisma';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function CartPage() {
  /**
   * SERVER-SIDE FETCH
   * Fetching cars that are currently marked as 'selected' or 'in-cart'.
   * In a full app, you would filter by a User ID or Session ID here.
   */
  const selectedCars = await prisma.car.findMany({
    where: {
      // Example logic: Fetching recently added items for the demo
      price: { gt: 0 } 
    },
    take: 3
  });

  /**
   * SERVER ACTION
   * Handles the final reservation logic directly on the server.
   */
  async function handleReservation(formData: FormData) {
    'use server';
    // Logic to update car status in Neon DB would go here
    console.log("Reservation confirmed in Neon DB");
    redirect('/contact?status=reserved');
  }

  const subtotal = selectedCars.reduce((acc: any, car: any) => acc + car.price, 0);
  const reservationFee = 500; // Flat fee for booking

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
            Your <span className="text-blue-600">Selection</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">
            Review your fleet before finalizing the reservation
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Selection List */}
          <div className="lg:col-span-2 space-y-6">
            {selectedCars.length > 0 ? (
              selectedCars.map((car: any) => (
                <div 
                  key={car.id} 
                  className="bg-white p-6 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Placeholder for Car Image */}
                  <div className="w-full md:w-48 h-32 bg-gray-900 rounded-3xl flex items-center justify-center text-white font-black italic text-lg overflow-hidden">
                    {car.brand[0]}{car.name[0]}
                  </div>

                  <div className="flex-grow text-center md:text-left">
                    <h2 className="text-2xl font-bold tracking-tight">{car.name}</h2>
                    <p className="text-blue-600 font-black uppercase text-xs tracking-widest">{car.brand}</p>
                    <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase italic">Verified Unit</span>
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-[10px] font-bold uppercase italic">Ready to Ship</span>
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p className="text-2xl font-black text-black">${car.price.toLocaleString()}</p>
                    <button className="text-red-500 text-xs font-bold uppercase tracking-widest mt-2 hover:underline">
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white py-32 rounded-[3.5rem] border-2 border-dashed border-gray-200 text-center">
                <p className="text-gray-400 font-black uppercase italic text-xl">Selection is empty</p>
                <Link href="/inventory" className="text-blue-600 font-bold underline mt-4 inline-block">
                  Go to Inventory
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Checkout Summary */}
          <div className="lg:col-span-1">
            <div className="bg-black text-white p-10 rounded-[3rem] shadow-2xl sticky top-32">
              <h3 className="text-xl font-black uppercase tracking-widest border-b border-white/10 pb-6 mb-8">
                Reservation Total
              </h3>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-gray-400 font-medium">
                  <span>Vehicles</span>
                  <span className="text-white font-black">{selectedCars.length}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-medium">
                  <span>Booking Fee</span>
                  <span className="text-white font-black">${reservationFee}</span>
                </div>
                <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                  <span className="text-xs font-black uppercase text-blue-400 tracking-widest">Total Due Now</span>
                  <span className="text-4xl font-black">${(selectedCars.length > 0 ? reservationFee : 0).toLocaleString()}</span>
                </div>
              </div>

              <form action={handleReservation}>
                <button 
                  type="submit"
                  disabled={selectedCars.length === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-800 disabled:text-gray-500 text-white py-5 rounded-2xl font-black text-lg transition-all active:scale-95 shadow-xl shadow-blue-900/20 uppercase tracking-widest"
                >
                  Confirm Booking
                </button>
              </form>

              <p className="text-[10px] text-gray-500 text-center mt-6 uppercase leading-relaxed tracking-tighter">
                By confirming, you agree to our terms of service. <br /> Secured by Neon Cloud Database.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}