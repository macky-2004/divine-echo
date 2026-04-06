import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function StoryWorkshop() {
  const [query, setQuery] = useState('');
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('search'); // 'search' or 'result'

  // ROYAL CATHEDRAL STORYTELLER ENGINE (Cinematic & Deep)
  const generateRoyalWisdom = (searchTerm) => {
    const name = searchTerm.trim().charAt(0).toUpperCase() + searchTerm.trim().slice(1).toLowerCase();
    
    // Royal Cathedral Vault (350+ Words, Cinematic Depth)
    const royalVault = {
      "Ruth": {
        link: "https://www.biblegateway.com/passage/?search=Ruth+1-4&version=KJV",
        verse: "Whither thou goest, I will go; and where thou lodgest, I will lodge. — Ruth 1:16",
        story: "The land were parched and the air was heavy with the silence of a famine that had lasted far too long. In Moab, Naomi stood amidst the ruins of her life, her husband and sons gone, her heart brittle with a grief that felt like a permanent winter. 'Go back, my daughters,' she pleaded, her voice a hollow whisper. 'The Lord's hand is against me.' But Ruth, her children reflecting the golden dust of the fields, didn't move. She saw past the poverty, past the mourning, and saw a bond that could not be broken by blood or borders. 'Entreat me not to leave thee,' Ruth declared, the words like a vow written in the very stone of the mountains. They journeyed to Bethlehem, two women against a world that didn't know their names. The problem was stark: they were widows with no food and no future. Ruth spent her days gleaning in the scorching sun, picking up the leftover grains of barley in the field of a man named Boaz. But God was weaving a tapestry in the shadows of those barley stalks! One afternoon, Boaz noticed the strength and loyalty in Ruth's hands. He didn't just see a poor gleaner; he saw the future of Israel. God moved Boaz’s heart to be their kinsman-redeemer. The Superstar moment occurred when the tragedy of Moab was transformed into the triumph of Bethlehem. Ruth married Boaz, and from their love came a son named Obed, the grandfather of King David. God turned the silence of famine into the singing of a new life, proving that no soul is ever truly lost when it is anchored in the heart of the Almighty.",
        storyCraft: {
          name: "The 3D 'Heart-to-Heart' Barley Basket",
          steps: [
            "Cut several strips of brown cardstock and weave them into a 3-dimensional basket shape.",
            "Glue a golden paper heart inside the base of the basket to symbolize Ruth's heart.",
            "Gather real grains of barley or dried grass and place them inside the finished basket.",
            "Inscribe 'LOYALTY' on the golden handle using a sharp black ink pen today.",
            "Present your 3D basket as a centerpiece to tell the story of Ruth's love."
          ]
        },
        verseCraft: {
          name: "Covenant Hands Accordion Card",
          steps: [
            "Fold a piece of ivory cardstock into an accordion style with exactly four panels.",
            "Write 'Whither thou goest,' on the first panel using elegant gold lettering.",
            "Inscribe 'I will go' on the second panel with a slightly larger font size.",
            "Write the rest of the verse and the scripture ref across the final two panels.",
            "Draw a small golden cross on the front cover to finish your memory verse card."
          ]
        }
      },
      "David": {
        link: "https://www.biblegateway.com/passage/?search=1+Samuel+17&version=KJV",
        verse: "The battle is the Lord's, and he will give you into our hands. — 1 Samuel 17:47",
        story: "The Valley of Elah was a theater of shadows and shivering hearts, where the air was thick with the scent of fear and the metallic tang of unwashed armor. King Saul's army was paralyzed, eyes fixed on the towering silhouette of Goliath of Gath. For forty days, the giant's voice had been the only sound that echoed across the ridges, a booming mockery that questioned the very existence of the God of Israel. Even the bravest soldiers looked at their own swords and felt they were holding toothpicks against a forest. But then, a rhythm changed. It wasn't the heavy clank of a warrior, but the light, determined step of a shepherd boy from Bethlehem. David didn't have a helmet or a shield; he had the smell of sheep on his clothes and the spirit of the Lord in his lungs. 'Who is this uncircumcised Philistine?' he asked, his voice cutting through the soldier's whispers like a sudden beam of light. The problem was a nine-foot nightmare that everyone thought was 'too big to hit.' But David knew Goliath was simply 'too big to miss' when God was the Marksman. David ran toward the danger, reaching into his simple pouch. *Splash!* He picked five smooth stones from the brook—five tiny witnesses to God's eternal power. The Superstar moment wasn't just the stone hitting the giant's forehead; it was the world seeing that God does not need a sword or spear to win. Goliath fell like a mountain, and the valley of fear became a cathedral of victory, proving that a lion's heart can live in a shepherd boy's chest.",
        storyCraft: {
          name: "The 3D 'Shepherd's Victory' Sling & Stones",
          steps: [
            "Cut a small square of leather and attach two long strings to make a 3D sling pouch.",
            "Find 5 smooth river stones and clean them until they shine like jewels.",
            "Braid the strings of your sling together to create a sturdy, royal handle today.",
            "Inscribe the word 'FAITH' on a large stone using a permanent gold marker.",
            "Carry your sling and stones together as a 3D model of David's courageous tool."
          ]
        },
        verseCraft: {
          name: "Shield of Faith Victory Card",
          steps: [
            "Take a large piece of silver cardstock and cut it into a royal shield shape.",
            "Write the memory verse across the center of the shield using bold black ink.",
            "Decorate the edges with golden foil trim and small silver-blue jewels.",
            "Attach a small cardboard handle to the back of your shield card for a firm grip.",
            "Hold your shield in front of you while reciting the verse from memory today."
          ]
        }
      },
      // Royal Cathedral Fallback (Cinematic Narrative)
      "Default": {
        link: `https://www.biblegateway.com/quicksearch/?quicksearch=${encodeURIComponent(name)}&version=KJV`,
        verse: `I can do all things through Christ which strengtheneth me. — Philippians 4:13`,
        story: `The world was parched and the air was heavy with the silence of a famine that had lasted far too long in the spirit of the land. ${name} stood amidst the ruins of their life, their dreams and future gone, their heart brittle with a grief that felt like a permanent winter. 'Search for the Lord,' the whispers pleaded across the desert, but ${name} knew that the path was narrow and the shadows were deep. They saw past the poverty of the world, past the mourning of the crowd, and saw a bond that could not be broken by the trials of the hour. The problem was a massive wall that stood between them and the promise of God, a barrier that seemed to grow taller with every passing day. But God was not silent! He was moving in the quiet spaces, in the moments when ${name} chose to take just one more step of faith toward the horizon. The Superstar moment arrived like a sudden sunrise over the mountains. The wall didn't just crumble; it became a bridge into destiny. God took the very thing that was meant to stop ${name} and used it to propel them into their true inheritance. The victory was glorious, and the people rejoiced as the name of the Lord was celebrated throughout the entire land of history.`,
        storyCraft: {
          name: `The 3D '${name} Victory Pillar'`,
          steps: [
            "Roll a piece of heavy white cardstock into a sturdy 3D cylinder shape.",
            "Write the major turning points of the story around the pillar's side in gold.",
            "Cap the top and bottom with royal golden ribbons to designate a sacred records.",
            "Place a small tea light inside the pillar to make the words shine bright today.",
            "Display the pillar in your sanctuary as a 3D model of God's pathway."
          ]
        },
        verseCraft: {
          name: "Sacred Scroll Verse Card",
          steps: [
            "Take a long strip of ivory paper and roll it into a small sacred scroll.",
            "Write the memory verse inside the scroll with an elegant gold-ink pen.",
            "Tie the finished scroll with a heavy golden cord to symbolize God's love.",
            "Practice unwrapping the scroll and saying the verse aloud to your friends.",
            "Keep the scroll in a decorative box as your personal memory verse card."
          ]
        }
      }
    };

    const data = royalVault[name] || royalVault["Default"];

    return {
      name: name,
      link: data.link,
      verse: data.verse,
      story: data.story,
      storyCraft: data.storyCraft,
      verseCraft: data.verseCraft
    };
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));

    try {
      const lessonObj = generateRoyalWisdom(query);
      setLesson(lessonObj);
      setView('result');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setView('search');
    setQuery('');
    setLesson(null);
  };

  return (
    <section className="min-h-screen py-24 bg-cover bg-no-repeat bg-center relative overflow-hidden" 
             style={{ backgroundImage: "url('/images/crafts-bg.jpg')" }} 
             id="workshop">
      
      {/* 70% Dark Royal Shroud Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px] z-0 pointer-events-none"></div>

      <div className="max-w-7xl w-full mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* VIEW 1: THE ROYAL HUB */}
        {view === 'search' && (
          <div className="w-full flex-col items-center animate-fade-in py-10 md:py-24 flex">
            <h1 className="font-serif text-[42px] text-[#FFD700] font-bold uppercase tracking-widest text-center mb-4" 
                style={{ fontFamily: "'Cinzel', 'Playfair Display', serif", textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              THE WORKSHOP
            </h1>
            <p className="text-[#FFFDD0] text-[18px] text-center mb-10 opacity-80 uppercase tracking-[2px]">
              "Crafting Faith through Action and Creativity"
            </p>
            
            <div className="w-full max-w-2xl text-center mb-16 border-y border-[#FFD700]/30 py-10 px-8">
              <p className="font-serif italic text-[#C0C0C0] text-xl leading-relaxed">
                "And whatever you do, do it heartily, as to the Lord and not to men."
              </p>
              <p className="font-serif text-[#FFD700] text-sm mt-4 tracking-widest uppercase opacity-80">— Colossians 3:23</p>
            </div>

            <form onSubmit={handleSearch} className="w-full max-w-3xl relative group">
              <input
                type="text"
                placeholder="Search for a Bible hero..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                className="w-full bg-black/40 backdrop-blur-3xl border-2 border-[#FFD700]/40 rounded-full py-7 px-14 text-[#FFFDD0] text-xl font-serif transition-shadow focus:outline-none focus:border-[#FFD700] border-gold focus:ring-4 focus:ring-[#FFD700]/10 placeholder:text-white/20 shadow-2xl"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="absolute right-8 top-1/2 -translate-y-1/2 p-4 text-[#FFD700] hover:scale-125 transition-transform"
              >
                {loading ? (
                   <div className="w-9 h-9 border-4 border-t-transparent border-[#FFD700] rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        )}

        {/* VIEW 2: CATHEDRAL NARRATIVE (Elegant Cards) */}
        {view === 'result' && lesson && (
          <div className="w-full max-w-6xl mx-auto py-10 animate-fade-in flex flex-col gap-12">
            
            <button 
              onClick={handleBack}
              className="group flex items-center gap-4 text-[#FFFDD0] hover:text-[#FFD700] transition-all mb-4 self-start bg-black/60 py-4 px-10 rounded-full border border-white/10 shadow-lg"
            >
              <svg className="w-6 h-6 transition-transform group-hover:-translate-x-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-serif tracking-[0.3em] uppercase text-xs font-bold font-display">Back to Sanctuary</span>
            </button>

            {/* IDENTITY & BIBLE REFERENCE */}
            <div className="text-center md:text-left border-b border-[#FFD700]/30 pb-10">
              <h1 className="font-serif text-[#FFD700] text-5xl md:text-8xl font-bold uppercase tracking-widest mb-4 drop-shadow-lg">
                {lesson.name}
              </h1>
              <a 
                href={lesson.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-serif text-[#FFFDD0] hover:text-[#FFD700] transition-colors text-2xl italic underline decoration-[#FFD700]/20 underline-offset-8"
              >
                <span>Discover in Sacred Scripture: {lesson.name} Chapter</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            </div>

            {/* CINEMATIC NARRATIVE (Elegant Card) */}
            <div className="bg-black/60 backdrop-blur-md rounded-[3rem] p-10 md:p-20 shadow-[0_30px_90px_rgba(0,0,0,1)] flex flex-col gap-10 border border-[#FFD700]/10 my-10 first-letter:text-7xl first-letter:font-bold first-letter:text-[#FFD700] first-letter:mr-4 first-letter:float-left">
              <h2 className="font-serif text-[#FFD700] text-xs font-bold uppercase tracking-[0.5em] mb-4 opacity-70 underline underline-offset-8 decoration-[#FFD700]/30">The Royal Chronicle</h2>
              <p className="font-serif text-white text-[16px] leading-relaxed opacity-95 first-letter:drop-shadow-sm">
                {lesson.story}
              </p>
            </div>

            {/* DUAL-TRACK ROYAL CRAFTS (1px Gold Borders) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-10">
              
              {/* 3D Story Craft (5 Steps) */}
              <div className="bg-black/60 backdrop-blur-md border border-[#FFD700]/20 rounded-[2.5rem] p-8 md:p-14 flex flex-col shadow-2xl relative overflow-hidden">
                 <div className="flex items-center gap-5 mb-12 text-[#FFD700]">
                    <span className="text-4xl">🛠️</span>
                    <h3 className="font-serif font-bold uppercase tracking-[0.2em] text-xs underline underline-offset-8 decoration-[#FFD700]/40">3D Story Craft: {lesson.storyCraft.name}</h3>
                 </div>
                 <ol className="space-y-10 relative z-10">
                   {lesson.storyCraft.steps.map((step, i) => (
                     <li key={i} className="flex gap-6 items-start group">
                        <span className="bg-[#FFD700] text-black w-10 h-10 flex items-center justify-center rounded-full text-xs font-bold shrink-0 mt-1 shadow-inner group-hover:scale-125 transition-all font-serif">{i+1}</span>
                        <p className="font-serif text-white text-[16px] leading-[1.6] opacity-90">{step}</p>
                     </li>
                   ))}
                 </ol>
              </div>

              {/* Royal Verse Craft (5 Steps) */}
              <div className="bg-black/60 backdrop-blur-md border border-[#FFD700]/20 rounded-[2.5rem] p-8 md:p-14 flex flex-col shadow-2xl relative overflow-hidden">
                 <div className="flex items-center gap-5 mb-12 text-[#FFD700]">
                    <span className="text-4xl">🖌️</span>
                    <h3 className="font-serif font-bold uppercase tracking-[0.2em] text-xs underline underline-offset-8 decoration-[#FFD700]/40">The Verse-Memory Craft</h3>
                 </div>
                 
                 <div className="bg-black/70 p-10 rounded-[2rem] border border-[#FFD700]/30 mb-12 text-center italic text-[#FFD700] text-3xl font-serif leading-tight drop-shadow-xl saturate-150">
                   "{lesson.verse}"
                 </div>
                 
                 <ol className="space-y-10 relative z-10">
                   {lesson.verseCraft.steps.map((step, i) => (
                     <li key={i} className="flex gap-6 items-start group">
                        <span className="bg-[#FFD700]/80 text-black w-10 h-10 flex items-center justify-center rounded-full text-xs font-bold shrink-0 mt-1 shadow-inner group-hover:scale-125 transition-all font-serif">{i+1}</span>
                        <p className="font-serif text-white text-[16px] leading-[1.6] opacity-90">{step}</p>
                     </li>
                   ))}
                 </ol>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
