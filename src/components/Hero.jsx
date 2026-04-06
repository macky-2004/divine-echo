import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let particles = [];
    const particleCount = 200;

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.1,
          opacity: Math.random() * 0.4 + 0.1, // Soft white/gold dust
          speedX: Math.random() * 0.4 - 0.2,
          speedY: Math.random() * -0.5 - 0.1 // Slowly floating up
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 253, 208, ${p.opacity})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(255, 215, 0, 0.5)"; // Reacting to gold rays
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around smoothly
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = window.requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // sets initial size and pushes particles
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative w-full h-screen bg-[url('/images/hero-section-pic.jpg')] bg-cover bg-center flex items-center justify-center overflow-hidden">
      {/* Sacred Cathedral Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/70 z-0 pointer-events-none"></div>
      
      {/* Sunbeam effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 md:w-96 h-full bg-gradient-to-b from-[#FFFDD0]/30 to-transparent blur-3xl transform rotate-[15deg] z-0 pointer-events-none mix-blend-screen mix-blend-overlay"></div>
      
      {/* Sacred Dust VFX */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none"
      />

      <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center relative z-10 mt-20">
        
        {/* TASK 1: SINGLE-LINE ROYAL HEADING */}
        <h1 
          className="text-[clamp(1.2rem,3.5vw,2.8rem)] text-white mb-8 uppercase tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] sm:whitespace-nowrap leading-tight" 
          style={{ fontFamily: '"Marcellus", serif', textShadow: '0 0 25px rgba(255,215,0,0.8), 0 2px 5px rgba(0,0,0,0.9)' }}
        >
          DIVINE ECHO : NURTURING THE ETERNAL SEED
        </h1>
        
        {/* TASK 2: SUB-HEADING & SCRIPTURE CLARITY */}
        <p className="text-white font-medium text-lg md:text-xl md:tracking-wide mb-6 max-w-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          Empowering teachers to build a generation on the Rock of Ages.
        </p>

        {/* Divider */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#FFD700] to-transparent mx-auto mb-6 opacity-80"></div>

        {/* Scripture */}
        <p 
          className="italic text-[#FFFDD0] text-lg md:text-2xl max-w-3xl leading-relaxed mb-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]" 
          style={{ fontFamily: '"Old Standard TT", serif', fontWeight: 400 }}
        >
          "Train up a child in the way he should go: and when he is old, he will not depart from it." <br/>
          <span className="text-sm tracking-widest uppercase mt-4 block text-[#D4AF37] font-sans style-normal">— Proverbs 22:6</span>
        </p>

        {/* TASK 3: THE SUBTLE GLOW CTA */}
        <a 
          href="#daily-bread" 
          className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 bg-amber-600 text-white font-bold uppercase tracking-widest text-sm rounded-[3px] hover:bg-amber-500 hover:-translate-y-1 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.4)] animate-pulse-glow"
        >
          START YOUR LESSON PREP
          {/* Chevron Down SVG */}
          <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </a>

      </div>
    </section>
  );
}
