export default function EnhancedReviews() {
  const reviews = [
    {
      name: "Michael R.",
      date: "Oct 2023",
      text: "The Pflugerville Roofing Company did an incredible job repairing storm damage on our roof. They were communicative, on time, and the quality is outstanding. Highly recommended!",
    },
    {
      name: "Sarah W.",
      date: "Nov 2023",
      text: "From the initial inspection to the final cleanup, their team was professional. The detailed breakdown they provided gave us total confidence in our new installation.",
    },
    {
      name: "David H.",
      date: "Jan 2024",
      text: "We had a serious leak and they responded immediately. Their water damage mitigation stopped what could have been a disaster. True local experts.",
    }
  ];

  return (
    <section className="py-16 bg-surface-container-lowest border-b border-outline-variant/20 animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Yelp Banner Area */}
        <div className="flex flex-col items-center gap-4 mb-12 text-center">
          <div className="flex items-center gap-2 bg-surface-white px-6 py-3 rounded-full shadow-md border border-surface-variant">
            <span className="material-symbols-outlined text-[#FF1A1A]">verified</span>
            <span className="font-bold text-primary tracking-tight text-label-md md:text-body-md uppercase">
              The Pflugerville Roofing Company is recommended on Yelp!
            </span>
          </div>
          <div className="flex items-center gap-1 text-secondary">
            <span className="material-symbols-outlined fill-1">star</span>
            <span className="material-symbols-outlined fill-1">star</span>
            <span className="material-symbols-outlined fill-1">star</span>
            <span className="material-symbols-outlined fill-1">star</span>
            <span className="material-symbols-outlined fill-1">star</span>
            <span className="ml-2 font-bold text-on-surface">Over 1406 Reviews</span>
          </div>
          <p className="text-body-lg text-on-surface-variant max-w-4xl mx-auto mt-2">
            As the premier Central Texas contractor, we have earned our reputation through unwavering quality and community trust. 
          </p>
        </div>

        {/* Enhanced Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-surface-white p-8 rounded-xl border border-surface-variant shadow-sm flex flex-col gap-4">
              <div className="flex text-secondary mb-2">
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
                <span className="material-symbols-outlined fill-1 text-lg">star</span>
              </div>
              <p className="text-body-md text-on-surface flex-grow italic">
                "{review.text}"
              </p>
              <div className="mt-4 pt-4 border-t border-surface-variant/50 flex justify-between items-center">
                <span className="font-bold text-primary text-label-md">{review.name}</span>
                <span className="text-on-surface-variant text-label-sm">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
