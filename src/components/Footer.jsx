import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#050A1F] border-t border-[#D4AF37]/30 pt-16 pb-6 px-6 md:px-12 text-[#FFD700] relative z-50">
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
        
        {/* Logo & Tagline */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-4 cursor-default">
            <img 
               src="/images/logo-of-divine.png" 
               alt="Divine Echo Logo" 
               className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]"
               onError={(e) => { e.target.outerHTML = '<div class="w-8 h-8 flex items-center justify-center text-3xl pb-1">✝</div>'; }}
            />
            <span className="text-2xl font-bold tracking-widest font-serif uppercase drop-shadow-md">
              Divine Echo
            </span>
          </div>
          <p className="font-serif italic text-[#FFFDD0] focus-within:tracking-wide text-[1.1rem]">
            A Teacher's Guide
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-col items-center text-center">
          <h4 className="font-serif uppercase tracking-[0.2em] font-bold mb-6 opacity-100">Quick Paths</h4>
          <nav className="flex flex-col gap-4 font-serif text-gray-600 text-lg">
            <a href="#daily-bread" className="hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300">Daily Bread</a>
            <a href="#reading-plan" className="hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300">Reading Plan</a>
            <a href="#workshop" className="hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300">The Workshop</a>
            <a href="#about" className="hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300">The Calling</a>
          </nav>
        </div>

        {/* The Fellowship / Newsletter placeholder */}
        <div className="flex flex-col items-center text-center">
          <h4 className="font-serif uppercase tracking-[0.2em] font-bold mb-6 opacity-100">The Fellowship</h4>
          <p className="font-serif text-gray-600 mb-6 max-w-[200px]">
            Join the community of Sunday School heroes dedicated to Truth.
          </p>
          <button className="px-6 py-2 border border-sacred-gold/50 text-yellow-400 hover:bg-sacred-gold hover:text-deep-midnight hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 font-serif tracking-widest uppercase text-xs font-bold">
            Join Newsletter
          </button>
        </div>

      </div>

      {/* Decorative Divider */}
      <div className="w-full flex items-center justify-center my-10 opacity-70">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/50 max-w-[200px]"></div>
        <div className="text-[#D4AF37] mx-6 text-2xl drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">☩</div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/50 max-w-[200px]"></div>
      </div>

      {/* Credits */}
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        <p className="font-serif text-[#FFFDD0]/70 text-base md:text-lg mb-2">
          Designed with Love by <span className="text-[#FFD700] font-bold tracking-widest mx-1 drop-shadow-sm">Jii</span> for Sunday School Heroes.
        </p>
        <p className="font-serif text-[#FFFDD0]/40 text-xs">
          &copy; {new Date().getFullYear()} Divine Echo. All rights reserved. Let us labor together in love.
        </p>
      </div>
    </footer>
  );
}
