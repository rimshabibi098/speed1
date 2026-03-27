'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) setStatus('success');
    } catch (error) {
      console.error("Submission error:", error);
      setStatus('idle');
    }
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8]">
            Direct <span className="text-blue-600">Consultation</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px] mt-6">
            Private Procurement • Global Logistics • Technical Support
          </p>
        </header>

        <div className="grid lg:grid-cols-5 gap-20">
          
          {/* Left: Contact Information (2 Cols) */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-blue-600 mb-4">The Headquarters</h3>
              <p className="text-2xl font-bold text-black leading-tight">
                88 Automotive Way, <br />
                Luxury District, City Center
              </p>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-blue-600 mb-4">Digital Inquiry</h3>
              <p className="text-2xl font-bold text-black">concierge@driveselect.com</p>
              <p className="text-gray-400 font-medium mt-2">+1 (555) 0123-4567</p>
            </div>

            <div className="pt-12 border-t border-gray-100">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Global Presence</h3>
              <div className="flex gap-8 text-sm font-black uppercase italic">
                <span>London</span>
                <span className="text-blue-600">Dubai</span>
                <span>Tokyo</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form (3 Cols) */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="bg-blue-600 text-white p-16 rounded-[4rem] text-center animate-in fade-in zoom-in duration-500">
                <h2 className="text-4xl font-black uppercase italic mb-4">Message Received</h2>
                <p className="font-medium opacity-80">A specialist will contact you within 24 hours.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-xs font-black uppercase tracking-widest border-b-2 border-white pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                    <input name="name" type="text" required className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                    <input name="email" type="email" required className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                  <select name="subject" className="w-full bg-gray-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-bold appearance-none">
                    <option>Vehicle Inquiry</option>
                    <option>Sourcing Request</option>
                    <option>Service Booking</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your Message</label>
                  <textarea name="message" rows={5} required className="w-full bg-gray-50 p-6 rounded-[2rem] border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-medium resize-none" />
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-xs hover:bg-blue-600 transition-all active:scale-95 disabled:bg-gray-200 shadow-2xl shadow-gray-200"
                >
                  {status === 'sending' ? 'Transmitting...' : 'Establish Contact'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}