import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function DailyBread() {
  const [manna, setManna] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodayManna = async () => {
      try {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const dateString = `${yyyy}-${mm}-${dd}`;

        const { data, error } = await supabase
          .from('daily_manna')
          .select('*')
          .eq('date', dateString)
          .single();

        if (error || !data) {
          setManna({
            verse: "I have loved you with an everlasting love; I have drawn you with unfailing kindness.",
            reference: "Jeremiah 31:3",
            explanation: "Even when the lesson is hard and the classroom is chaotic, His love surrounds both you and the children. You are a vessel of His kindness in the garden of their growing hearts.",
            prayer: "Lord, let Your everlasting love flow through my actions today, touching every child I teach with the same grace You have shown me."
          });
        } else {
          const parts = data.verse.split('—');
          setManna({
            verse: parts[0]?.trim() || data.verse,
            reference: parts[1]?.trim() || "",
            explanation: data.explanation,
            prayer: data.prayer
          });
        }
      } catch (err) {
        // Silent fallback
      } finally {
        setLoading(false);
      }
    };

    fetchTodayManna();
  }, []);

  if (loading) {
    return (
      <section className="relative flex flex-col items-center justify-center bg-[#0A0A0A] py-16">
        <div className="text-[#FFD700] font-serif text-2xl tracking-[0.2em] uppercase animate-pulse">
          Seeking Wisdom...
        </div>
      </section>
    );
  }

  return (
    <section id="daily-bread" 
             className="relative py-[80px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center overflow-hidden" 
             style={{ backgroundImage: "url('/images/daily-bread-bg.jpg')" }}>
      
      {/* Dark Cathedral Overlay */}
      <div className="absolute inset-0 bg-black/80 z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-[#FFD700] text-[38px] font-bold uppercase tracking-widest mb-4"
              style={{ fontFamily: "'Cinzel', serif", textShadow: '0 4px 15px rgba(212,175,55,0.4)' }}>
            Daily Bread
          </h2>
          <p className="text-[#E0E0E0]/80 text-[18px] tracking-[3px] uppercase opacity-95">
            "Spiritual Nourishment for Your Soul"
          </p>
          <div className="w-24 h-px bg-[#FFD700]/30 mx-auto mt-4"></div>
        </div>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-stretch max-w-6xl mx-auto h-full">
          
          {/* Left Column (The Scripture Decree) */}
          <div className="w-full relative flex items-center justify-center min-h-[500px] shadow-2xl rounded-lg group animate-float overflow-hidden">
            {/* Parchment Background */}
            <div 
              className="absolute inset-0 bg-contain bg-center bg-no-repeat transition-transform duration-[1500ms] group-hover:scale-110"
              style={{ backgroundImage: "url('/images/daily-bread.jpg')" }}
            >
               <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
            </div>

            {/* Daily Decree Inside Parchment (Vertical Column of Light) */}
            <div className="relative z-20 w-full h-full p-4 flex flex-col items-center justify-center text-center">
              
              <div className="w-[55%] max-w-[350px] mx-auto flex flex-col items-center gap-10">
                <span className="font-serif tracking-[0.5em] uppercase text-[9px] font-bold text-[#FFD700]/60 border-b border-[#FFD700]/20 pb-2">Eternal Decree</span>
                
                <p className="font-serif text-[#FFFFF0] text-[24px] leading-[1.6] font-bold uppercase tracking-wide drop-shadow-[2px_2px_4px_rgba(0,0,0,1)]"
                   style={{ fontFamily: "'Cinzel', serif", textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                   "{manna?.verse}"
                </p>

                <div className="w-12 h-px bg-[#FFD700]/40"></div>
                <p className="font-serif text-[#FFD700] text-[20px] tracking-[0.2em] uppercase font-bold drop-shadow-[1px_1px_2px_rgba(0,0,0,0.8)]">
                   {manna?.reference}
                </p>
              </div>

            </div>
          </div>

          {/* Right Column (The Insights) */}
          <div className="flex flex-col gap-[30px] justify-center">
            
            {/* Top Card: The Manna (Explanation) */}
            <div className="bg-black/60 backdrop-blur-[8px] border-t-2 border-t-[#FFD700] border border-white/5 p-8 md:p-12 rounded-lg shadow-2xl hover:-translate-y-1 transition-transform duration-500">
               <div className="flex items-center gap-4 mb-6">
                  <span className="text-2xl">🕯️</span>
                  <h3 className="text-[#FFD700] font-serif text-base font-bold tracking-[0.2em] uppercase">The Heavenly Manna</h3>
               </div>
               <p className="font-serif text-[#E0E0E0] text-[17px] leading-relaxed opacity-95">
                 {manna?.explanation}
               </p>
            </div>

            {/* Bottom Card: Your Daily Prayer */}
            <div className="bg-black/60 backdrop-blur-[8px] border-b-2 border-b-[#FFD700] border border-white/5 p-8 md:p-12 rounded-lg shadow-2xl hover:-translate-y-1 transition-transform duration-500 relative group overflow-hidden">
               <div className="flex items-center gap-4 mb-6">
                  <span className="text-2xl">📜</span>
                  <h3 className="text-[#FFD700] font-serif text-base font-bold tracking-[0.2em] uppercase">Your Heart's Prayer</h3>
               </div>
               <p className="font-serif text-[#E0E0E0] italic text-[17px] leading-relaxed opacity-95 pl-5 border-l-2 border-[#FFD700]/30 py-1">
                 "{manna?.prayer}"
               </p>
               <div className="absolute right-6 bottom-6 text-[#FFD700]/10 text-8xl pointer-events-none group-hover:scale-110 transition-transform">🕊️</div>
            </div>

          </div>

        </div>
      </div>

      <style jsx>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </section>
  );
}
