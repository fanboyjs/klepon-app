const FeatureSection = () => (
  <section className="py-12 bg-[#e8f3ec] ">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 rounded-2xl bg-white p-8 shadow-sm ">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3 text-primary">
            <span className="material-symbols-outlined">
              verified
            </span>
            <span className="font-bold text-sm tracking-wide uppercase">
              Quality Guarantee
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text-main ">
            Taste the difference of authentic palm sugar
          </h2>
          <p className="text-gray-600 mb-6">
            We only use organic palm sugar from Blitar and fresh
            coconuts grated daily. No preservatives, 100% natural
            ingredients.
          </p>
          {/* Stats removed for brevity, add back as needed */}
        </div>
        <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-xl bg-gray-200 overflow-hidden relative">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAgZCWqw5bRSR7h6rXOR7x30JowW7KOtmmvZNUlygVnqHNkYLjXubnqFOmbsgLJXADJ84zfFP2DXj75ibGSRYIqPVLCp6B9uy7TRGRqP8YeP2AldmFcQkCvI0hB0HMOajZThseLJ0YmtmJhra6T9eTM-iqvgAR2ITQBWVdDtBvm6ZG_dwabR21qg9y5UX8sdkrCPRNkb4qNDjRai-EMF7t0-rvJ9PzrPLSlrXXr-rqQ8fImqgYNvqy2e6N6YTMs3dEdyxkkoZj8UBs')",
            }}></div>
        </div>
      </div>
    </div>
  </section>
);

export default FeatureSection;
