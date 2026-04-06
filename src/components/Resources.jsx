import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import VerseCard from './VerseCard';

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Crafts', 'Verse Cards', 'Lessons'];

  const fetchResources = async () => {
    setLoading(true);
    try {
      let query = supabase.from('materials').select('*');
      
      if (search) {
        query = query.ilike('content', `%${search}%`);
      }
      if (activeCategory !== 'All') {
        query = query.eq('category', activeCategory);
      }

      const { data, error } = await query;
      
      if (error || !data || data.length === 0) {
         // Silently use dummy data if the table is missing or empty
         throw new Error("Missing table or no data");
      }
      setResources(data);
    } catch (err) {
      // Fallback dummy data if table is missing or empty so UI doesn't break during dev
      const dummyData = [
        { id: '1', title: 'The Creation', category: 'Verse Cards', content: 'In the beginning God created the heavens and the earth. — Genesis 1:1', image_url: 'verse-card-creation.jpg' },
        { id: '2', title: 'Fruit of the Spirit', category: 'Crafts', content: 'But the fruit of the Spirit is love, joy... — Gal 5:22', image_url: 'craft-fruit.jpg' },
        { id: '3', title: 'The Lost Sheep', category: 'Lessons', content: 'Rejoice with me; I have found my lost sheep. — Luke 15:6', image_url: 'lesson-sheep.jpg' },
        { id: '4', title: 'Noah Ark Connect', category: 'Crafts', content: 'Connect the dots to reveal Noahs mighty ark!', image_url: 'craft-noah.jpg' },
        { id: '5', title: 'David & Goliath', category: 'Verse Cards', content: 'The Lord who rescued me from the paw of the lion will rescue me. — 1 Samuel 17:37', image_url: 'verse-card-david.jpg' },
        { id: '6', title: 'Crown of Thorns', category: 'Lessons', content: 'Using a paper plate and brown string, weave a crown to remember His sacrifice.', image_url: 'lesson-cross.jpg' },
      ];
      
      let filtered = dummyData;
      if (search) {
        filtered = filtered.filter(item => item.content.toLowerCase().includes(search.toLowerCase()) || item.title.toLowerCase().includes(search.toLowerCase()));
      }
      if (activeCategory !== 'All') {
        filtered = filtered.filter(item => item.category === activeCategory);
      }
      setResources(filtered);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchResources();
    }, 400); // 400ms debounce
    return () => clearTimeout(timeoutId);
  }, [search, activeCategory]);

  return (
    <section className="py-10 min-h-screen relative overflow-hidden" id="resources">
      {/* Playful background sunburst */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_#ffffff_0%,_transparent_50%)] opacity-100 pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-serif font-bold text-[#FFD700] mb-6 drop-shadow-sm">Resource Discovery</h2>
          <p className="text-base text-[#FFFDD0]/60 font-serif max-w-2xl mx-auto leading-relaxed">Explore and print high-quality verse cards, crafts, and activities tailored exactly for your little ones.</p>
        </div>

        {/* Dynamic Search & Filter Bar Custom Themed */}
        <div className="relative flex flex-col items-center gap-6 bg-slate-900 p-8 md:p-12 rounded-3xl shadow-2xl mb-16 z-30 overflow-hidden border-4 border-[#3e2723]">
          
          {/* Wooden Chest Textural Background map */}
          <div className="absolute inset-0 bg-[url('/images/wooden-chest.jpg')] bg-cover bg-center opacity-100  pointer-events-none"></div>

          <div className="w-full max-w-2xl relative z-10 group">
            <svg className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-[#FFD700] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Search resources, verses, or keywords..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-6 py-4 bg-[#1A1A1B]/95 border-2 border-[#FFD700]/30 rounded-full focus:outline-none focus:border-[#FFD700] focus:ring-4 focus:ring-[#FFD700]/20 transition-all font-serif text-[#FFD700] font-bold placeholder:text-slate-500 placeholder:font-normal text-lg shadow-inner"
            />
          </div>

          {/* Clickable Category Pills */}
          <div className="flex flex-wrap gap-4 justify-center w-full relative z-10 mt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-3 rounded-full text-sm sm:text-base font-bold transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden ${activeCategory === cat ? 'bg-[#FFD700] text-[#FFFDD0] shadow-[0_5px_15px_rgba(255,215,0,0.6)] scale-105 border-2 border-transparent' : 'bg-[#1A1A1B]/90 text-[#FFFDD0]/80 hover:bg-[#1A1A1B] hover:-translate-y-0.5 border-2 border-[#FFD700]/30'}`}
              >
                {/* Dynamically append the stone-arch thumbnail uniquely to the Crafts button */}
                {cat === 'Crafts' && (
                   <img src="/images/stone-arch.png" className="w-6 h-6 object-contain " alt="arch" onError={(e) => {e.target.style.display='none'}} />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Grid / Loading / Empty States */}
        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 gap-6">
             <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#E3F2FD] border-t-[#FFD700]"></div>
             <p className="font-serif font-bold text-slate-500 tracking-widest uppercase">Fetching...</p>
          </div>
        ) : resources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {resources.map((item) => (
              <VerseCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-[#1A1A1B] rounded-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border-2 border-dashed border-slate-200">
            <img src="/images/wooden-chest.png" alt="Empty Chest" className="w-20 h-20 object-contain mb-6 mx-auto drop-shadow-lg" onError={(e) => {e.target.style.display='none'; e.target.nextSibling.style.display='block'}} />
            <div className="text-4xl mb-6 hidden">🔍</div>
            <h3 className="text-2xl font-bold font-serif text-[#FFD700] mb-4">No resources found</h3>
            <p className="text-slate-500 font-serif mb-8 text-base max-w-md mx-auto">We couldn't find any printable material matching <span className="font-bold text-[#FFFDD0]/80">"{search}"</span> in the <span className="font-bold text-[#FFFDD0]/80">{activeCategory}</span> category.</p>
            <button 
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="px-10 py-4 bg-[#E3F2FD] text-blue-800 font-bold tracking-widest uppercase rounded-2xl hover:bg-[#c9e6fc] hover:shadow-md hover:-translate-y-1 transition-all"
            >
              Reset Search Filter
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
