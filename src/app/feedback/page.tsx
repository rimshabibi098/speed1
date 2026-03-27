'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FeedbackPage() {
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      userName: formData.get('userName'),
      rating: Number(rating),
      comment: formData.get('comment'),
    };

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        router.push('/reviews?status=success');
      }
    } catch (error) {
      console.error('Submission failed', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#fafafa]">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">
            Share Your <span className="text-blue-600">Legacy</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-4">
            Your experience fuels our pursuit of perfection
          </p>
        </header>

        {/* Feedback Form */}
        <div className="bg-white p-10 md:p-16 rounded-[3.5rem] shadow-2xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Name Input */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 ml-2">
                Full Name / Alias
              </label>
              <input 
                name="userName"
                type="text" 
                required
                placeholder="E.g. J. Verlander"
                className="w-full bg-gray-50 p-6 rounded-2xl border border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-bold text-lg"
              />
            </div>

            {/* Star Rating Selector */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 ml-2">
                Experience Rating
              </label>
              <div className="flex gap-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-3xl transition-transform active:scale-90 ${
                      rating >= star ? 'grayscale-0 scale-110' : 'grayscale opacity-30'
                    }`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Area */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 ml-2">
                Your Story
              </label>
              <textarea 
                name="comment"
                required
                rows={5}
                placeholder="Tell us about your acquisition or service experience..."
                className="w-full bg-gray-50 p-6 rounded-3xl border border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium text-lg resize-none"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-xs hover:bg-blue-600 disabled:bg-gray-200 transition-all shadow-xl shadow-gray-200 active:scale-95"
            >
              {loading ? 'Transmitting...' : 'Post Review'}
            </button>
          </form>
        </div>

        <p className="text-center mt-12 text-[9px] font-black text-gray-300 uppercase tracking-widest">
          All submissions are verified by Drive Select Administration
        </p>
      </div>
    </main>
  );
}