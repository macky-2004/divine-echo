import React from 'react';

export default function About() {
  return (
    <section className="py-10 bg-cover bg-no-repeat bg-center relative overflow-hidden" 
             style={{ backgroundImage: "url('/images/about-bg.jpg')", minHeight: 'auto' }} 
             id="about">
      
      {/* Dark Cathedral Gradient Overlay (80%) */}
      <div className="absolute inset-0 bg-black/80 z-0 pointer-events-none"></div>

      <div className="max-w-[700px] mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* SLEEK SCROLL GLASSMORPHISM CONTAINER */}
        <div className="w-full bg-black/30 backdrop-blur-[4px] border-t-2 border-b-2 border-[#FFD700]/40 py-10 px-8 md:px-12 flex flex-col items-center animate-fade-in shadow-2xl">
          
          <h2 className="font-serif text-[#FFD700] text-[32px] font-bold uppercase tracking-[0.2em] text-center mb-8 drop-shadow-lg"
              style={{ fontFamily: "'Cinzel', serif" }}>
            A Heart Called to Harvest
          </h2>

          {/* COMPACT CONTENT (2 Punchy Paragraphs) */}
          <div className="space-y-6 text-[#E0E0E0] text-[16px] leading-[1.5] text-center font-serif">
            <p className="italic text-[#FFD700]/90">
              "Grace and peace be unto you, fellow servant. Having walked the same path as a Sunday School teacher, I know the weight of the calling and the joy of seeing faith sprout in a young heart."
            </p>

            <p className="opacity-80">
              I created Divine Echo as a digital sanctuary where prep meets deep inspiration. Let's build a generation unshakable on the Rock of Ages, laboring together to water the garden of His kingdom.
            </p>

            {/* COMPACT SCRIPT SIGNATURE */}
            <div className="pt-6">
              <p className="text-[#FFD700] text-xl md:text-2xl font-bold tracking-wide italic" 
                 style={{ fontFamily: "'Great Vibes', cursive" }}>
                "From my classroom to yours, with prayer and grace."
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
