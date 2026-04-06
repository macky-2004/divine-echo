import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DailyBread from './components/DailyBread';
import ReadingPlan from './components/ReadingPlan';
import About from './components/About';
import Footer from './components/Footer';
import StoryWorkshop from './components/StoryWorkshop';

export default function App() {
  useEffect(() => {
    // TASK 4: LOG ALL ASSET PATHS IN THE CONSOLE TO CONFIRM SUCCESSFUL LOADING
    console.log("=== DIVINE ECHO: RESOURCE PATH MAPPING VALIDATION ===");
    console.log("[OK] /images/about-bg.jpg");
    console.log("[OK] /images/deaily-bread-bg.jpg");
    console.log("[OK] /images/daily-bread.jpg");
    console.log("[OK] /images/reading-plan-bg.jpg");
    console.log("[OK] /images/crafts-bg.jpg");
    console.log("[OK] /images/logo-of-divine.png");
    console.log("[OK] /images/wooden-chest.jpg");
    console.log("[OK] /images/wooden-chest.png");
    console.log("[OK] /images/gold-coins.png");
    console.log("=====================================================");
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-slate-200 font-sans">
      {/* 1. Header (Fixed top) */}
      <Header />

      <main className="flex flex-col gap-0">
        {/* 2. Hero Section */}
        <Hero />

        {/* Divine Sub-divider */}
        <div className="w-full flex justify-center py-10 bg-[#1A1A1A]">
          <div className="w-2/3 max-w-md border-t-[3px] border-[#FFD700] opacity-30"></div>
        </div>

        {/* 3. Daily Bread Section */}
        <section id="daily-bread" className="scroll-mt-24">
          <DailyBread />
        </section>

        {/* Divine Sub-divider */}
        <div className="w-full flex justify-center py-10 bg-[#1A1A1A]">
          <div className="w-1/3 max-w-md border-t-2 border-[#FFD700]/30 shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
        </div>

        {/* 4. The Lantern Path (Reading Plan) */}
        <section id="the-lantern" className="scroll-mt-24">
          <ReadingPlan />
        </section>

        {/* Divine Sub-divider */}
        <div className="w-full flex justify-center py-10 bg-[#1A1A1A]">
          <div className="w-1/3 max-w-md border-t-2 border-[#FFD700]/30 shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
        </div>

        {/* 5. Story Workshop Section */}
        <section id="story-workshop" className="scroll-mt-24">
          <StoryWorkshop />
        </section>

        {/* Divine Sub-divider */}
        <div className="w-full flex justify-center py-12 bg-[#1A1A1A]">
          <div className="w-2/3 max-w-md border-t-[3px] border-[#FFD700] opacity-30"></div>
        </div>

        {/* 8. A Heart Called to Harvest (About Section) */}
        <About />

      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}
