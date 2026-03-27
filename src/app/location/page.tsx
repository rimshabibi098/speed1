import Link from 'next/link';

export default function LocationPage() {
  // Replace this with your actual Google Maps Embed URL
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5543!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2s!4v1614123456789!5m2!1sen!2s";

  const schedule = [
    { days: "Monday - Friday", hours: "09:00 AM - 09:00 PM" },
    { days: "Saturday", hours: "10:00 AM - 06:00 PM" },
    { days: "Sunday", hours: "By Appointment Only" },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-16">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none mb-6">
            Visit the <span className="text-blue-600">Studio</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            Experience our exclusive collection in person. Our flagship showroom is 
            located in the heart of the automotive district.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left: Contact & Hours Cards */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Address Card */}
            <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em] block mb-4">
                Flagship Location
              </span>
              <h2 className="text-2xl font-bold text-black mb-2 uppercase tracking-tight">Drive Select HQ</h2>
              <address className="not-italic text-gray-600 leading-loose font-medium">
                88 Automotive Way, <br />
                Luxury District, <br />
                City Center, 54000
              </address>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Direct Line</p>
                <p className="text-lg font-black text-black tracking-tighter">+1 (555) 0123-4567</p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-black text-white p-10 rounded-[3rem] shadow-2xl">
              <h3 className="text-lg font-black uppercase tracking-widest mb-8 border-b border-white/10 pb-4">
                Showroom <span className="text-blue-400 italic">Hours</span>
              </h3>
              <div className="space-y-4">
                {schedule.map((item) => (
                  <div key={item.days} className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold uppercase tracking-tighter">{item.days}</span>
                    <span className="font-black italic">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* External Navigation Link */}
            <a 
              href="https://maps.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full bg-blue-600 text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20 active:scale-95"
            >
              Get Directions on Mobile
            </a>
          </div>

          {/* Right: Interactive Map Display */}
          <div className="lg:col-span-2 relative h-[500px] lg:h-auto min-h-[600px] rounded-[4rem] overflow-hidden border-8 border-gray-50 shadow-inner group">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000"
            ></iframe>
            
            {/* Floating Status Badge */}
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-white flex items-center gap-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-black">
                Showroom is Currently Open
              </span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}