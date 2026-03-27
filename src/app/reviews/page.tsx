import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function ReviewsPage() {
  /**
   * DATA FETCHING
   * Fetching all feedbacks from Neon DB using Prisma 6.
   * We order them by 'createdAt' so the newest stories appear first.
   */
  const reviews = await prisma.feedback.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  // Helper to render star rating
  const renderStars = (rating: number) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] mb-6">
              Client <span className="text-blue-600">Stories</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed border-l-8 border-blue-600 pl-8">
              Real experiences from our global community of automotive enthusiasts. 
              Transparency and trust are our primary horsepowers.
            </p>
          </div>
          
          <Link 
            href="/feedback" 
            className="bg-black text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-blue-600 transition-all shadow-xl shadow-gray-200 active:scale-95"
          >
            Write a Review
          </Link>
        </header>

        {/* Reviews Masonry-style Grid */}
        {reviews.length > 0 ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {reviews.map((review: any) => (
              <div 
                key={review.id} 
                className="break-inside-avoid bg-gray-50 p-10 rounded-[3rem] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group"
              >
                {/* Star Rating & Date */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-blue-600 font-bold tracking-widest text-lg">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em]">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Comment Content */}
                <p className="text-gray-700 text-lg leading-relaxed mb-10 italic font-medium">
                  "{review.comment}"
                </p>

                {/* User Identity Section */}
                <div className="flex items-center gap-5 border-t border-gray-100 pt-8">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-black text-sm uppercase italic shadow-lg group-hover:bg-blue-600 transition-colors">
                    {review.userName?.charAt(0) || "U"}
                  </div>
                  <div>
                    <h3 className="font-black text-black uppercase text-sm tracking-widest">
                      {review.userName || "Verified Client"}
                    </h3>
                    <p className="text-blue-600 text-[9px] font-black uppercase tracking-tighter">
                      Verified Purchase
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-40 text-center bg-[#fafafa] rounded-[4rem] border-2 border-dashed border-gray-200">
            <h3 className="text-3xl font-black text-gray-300 uppercase italic tracking-tighter">
              No Stories Shared Yet
            </h3>
            <p className="text-gray-400 mt-4 font-bold uppercase text-[10px] tracking-widest">
              Be the first to share your experience with Drive Select.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}