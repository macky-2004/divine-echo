import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ReadingPlan() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completions, setCompletions] = useState({
    ot_completed: false,
    nt_completed: false,
    psalm_completed: false
  });

  useEffect(() => {
    const fetchTodayPlan = async () => {
      try {
        const today = new Date();
        const month = today.getMonth() + 1;
        const day = today.getDate();

        const { data, error } = await supabase
          .from('reading_plan')
          .select('*')
          .eq('month', month)
          .eq('day', day)
          .single();

        if (error || !data) {
          // Fallback to the Sacred Standard if no specific data exists
          setPlan({
            id: null,
            ot_portion: "Genesis 1-3",
            nt_portion: "Matthew 1",
            psalm_portion: "Psalm 1"
          });
        } else {
          setPlan(data);
          setCompletions({
            ot_completed: data.ot_completed || false,
            nt_completed: data.nt_completed || false,
            psalm_completed: data.psalm_completed || false
          });
        }
      } catch (err) {
        console.error("Failed to fetch reading plan:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodayPlan();
  }, []);

  const handleToggle = async (field) => {
    const newValue = !completions[field];
    setCompletions(prev => ({ ...prev, [field]: newValue }));

    if (plan && plan.id) {
      try {
        await supabase
          .from('reading_plan')
          .update({ [field]: newValue })
          .eq('id', plan.id);
      } catch (err) {
        console.error("Error updating completion status:", err);
      }
    }
  };

  const completedCount = Object.values(completions).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 3) * 100);

  if (loading) {
    return (
      <section className="py-20 flex justify-center bg-[#1A1A1A]">
        <div className="text-[#D4AF37] font-display animate-pulse uppercase tracking-widest text-xl">
          Polishing the Lantern...
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-cover bg-no-repeat bg-center bg-fixed relative border-t border-b border-[#D4AF37]/20" 
             style={{ backgroundImage: "url('/images/reading-plan-bg.jpg')" }} 
             id="the-lantern">
      
      {/* Sacred Shroud Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-[#D4AF37] font-display text-5xl md:text-6xl font-bold uppercase tracking-widest mb-4 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            The Lantern
          </h2>
          <p className="text-[#FFFDD0]/80 font-serif text-xl md:text-2xl italic mb-10 max-w-3xl mx-auto">
            "Illuminating Your Daily Path Through His Word."
          </p>
          
          <div className="w-full max-w-2xl mx-auto border-t border-b border-[#D4AF37]/20 py-8">
            <p className="font-serif italic text-white/90 text-lg md:text-xl leading-relaxed">
              "Your word is a lamp to my feet and a light to my path."
            </p>
            <p className="font-serif text-[#D4AF37] text-sm mt-3 tracking-widest uppercase">— Psalm 119:105</p>
          </div>
        </div>

        {/* The 3-Card System (Horizontal on Desktop, Stacked on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          
          {/* OT Card */}
          <ReadingCard 
            icon={<BookOpenIcon />}
            title="Old Testament"
            content={plan?.ot_portion}
            isCompleted={completions.ot_completed}
            onToggle={() => handleToggle('ot_completed')}
          />

          {/* NT Card */}
          <ReadingCard 
            icon={<CrossIcon />}
            title="New Testament"
            content={plan?.nt_portion}
            isCompleted={completions.nt_completed}
            onToggle={() => handleToggle('nt_completed')}
          />

          {/* Psalms/Proverbs Card */}
          <ReadingCard 
            icon={<MusicIcon />}
            title="Psalms & Proverbs"
            content={plan?.psalm_portion}
            isCompleted={completions.psalm_completed}
            onToggle={() => handleToggle('psalm_completed')}
          />

        </div>

        {/* Progress Bar Area */}
        <div className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
           <div className="flex justify-between items-end mb-4">
              <span className="font-display text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Daily Illumination</span>
              <span className="font-serif text-[#FFFDD0] text-lg font-bold">{progressPercent}%</span>
           </div>
           <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-[#D4AF37]/20 shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFFDD0] transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(212,175,55,0.6)]"
                style={{ width: `${progressPercent}%` }}
              ></div>
           </div>
        </div>

      </div>
    </section>
  );
}

function ReadingCard({ icon, title, content, isCompleted, onToggle }) {
  return (
    <div className={`group relative p-8 rounded-2xl border-2 transition-all duration-500 overflow-hidden cursor-pointer
      ${isCompleted 
        ? 'bg-black/60 border-[#D4AF37]/40 shadow-inner backdrop-blur-md opacity-60 grayscale-[0.5]' 
        : 'bg-white/5 border-white/10 hover:border-[#D4AF37]/60 hover:bg-white/10 shadow-2xl backdrop-blur-lg'
      }`}>
      
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 flex flex-col items-center text-center h-full">
        <div className={`mb-6 transition-transform duration-500 group-hover:scale-125 ${isCompleted ? 'text-white/40' : 'text-[#D4AF37]'}`}>
          {icon}
        </div>
        
        <h3 className={`font-display text-sm uppercase tracking-[0.2em] mb-4 transition-colors ${isCompleted ? 'text-white/50' : 'text-[#D4AF37]'}`}>
          {title}
        </h3>
        
        <p className={`font-serif text-2xl md:text-3xl font-bold mb-10 min-h-[3.5rem] flex items-center transition-all ${isCompleted ? 'text-white/40 line-through decoration-[#D4AF37]/30' : 'text-[#FFFDD0]'}`}>
          {content}
        </p>

        {/* Mark as Read Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={`mt-auto flex items-center gap-2 px-6 py-2 rounded-full border transition-all duration-300 font-display text-[10px] uppercase tracking-widest font-bold
            ${isCompleted 
              ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.5)]' 
              : 'bg-transparent text-[#FFFDD0]/60 border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37]'
            }`}
        >
          {isCompleted ? (
            <>
              <span>✓ Read</span>
            </>
          ) : (
            <span>Mark as Read</span>
          )}
        </button>
      </div>

      {/* Completion Icon Overlay */}
      {isCompleted && (
        <div className="absolute top-4 right-4 text-[#D4AF37]/40 animate-fade-in">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  );
}

// Minimalist Icons
function BookOpenIcon() {
  return (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m-4-12h8" />
    </svg>
  );
}

function MusicIcon() {
  return (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
    </svg>
  );
}
