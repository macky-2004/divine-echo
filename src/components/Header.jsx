import React from 'react';

export default function Header() {
  const navItems = [
    { label: "Daily Bread", link: "#daily-bread" },
    { label: "The Lantern", link: "#the-lantern" },
    { label: "The Workshop", link: "#workshop" },
    { label: "The Calling", link: "#about" }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/10 backdrop-blur-sm transition-all duration-300 py-2">
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        
        {/* Logo - Far Left */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img 
             src="/images/logo-of-divine.png" 
             alt="Divine Echo Logo" 
             className="w-12 h-12 object-contain drop-shadow-[0_0_10px_rgba(234,179,8,0.6)]"
             onError={(e) => { e.target.outerHTML = '<div class="w-10 h-10 flex items-center justify-center text-yellow-500 font-bold text-4xl">✝</div>'; }}
          />
          <span 
            className="text-lg md:text-xl font-bold tracking-widest text-[#D4AF37] uppercase"
            style={{ fontFamily: '"Cinzel Decorative", serif', textShadow: '0 0 5px rgba(255, 215, 0, 0.3)' }}
          >
            Divine Echo
          </span>
        </div>

        {/* Navigation - Middle-to-Right */}
        <nav className="hidden md:flex gap-12 items-center">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={item.link}
              className="group text-[#FFFDD0]/80 font-display uppercase tracking-widest text-sm font-semibold transition-all duration-300 hover:scale-110 hover:text-[#FFFDD0]"
              style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
            >
              {item.label}
              
              {/* Subtle underline effect on hover matching the Cathedral style */}
              <div className="h-px w-0 bg-[#FFD700] transition-all duration-300 group-hover:w-full mt-1 opacity-0 group-hover:opacity-100 shadow-[0_0_5px_rgba(255,215,0,0.5)]"></div>
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
}
