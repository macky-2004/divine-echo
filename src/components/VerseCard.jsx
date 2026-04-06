import React from 'react';
import { jsPDF } from 'jspdf';

export default function VerseCard({ item }) {
  // Use local assets exclusively per prompt constraints
  const imageUrl = `/images/${item.image_url || 'fallback.jpg'}`;

  const handleDownloadPDF = async () => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 15; // 15mm safety margin
      const contentWidth = pdfWidth - margin * 2;
      
      const img = new Image();
      img.src = imageUrl;
      // Ensuring the image scales perfectly within the safety margins while maintaining aspect ratio
      img.onload = () => {
          const contentHeight = (img.height * contentWidth) / img.width;
          pdf.addImage(img, 'JPEG', margin, margin, contentWidth, contentHeight);
          pdf.save(`VerseCard_${item.title.replace(/\s+/g, '_')}.pdf`);
      };
      img.onerror = () => {
          alert('Failed to load the local high-res image for physical PDF generation.');
      }
    } catch (err) {
      console.error("PDF generation failed:", err);
    }
  };

  return (
    <div className="flex flex-col bg-[#0B132B]/60 backdrop-blur-lg rounded-sm shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:-translate-y-[5px] transition-all duration-300 border border-yellow-600/30 overflow-hidden group">
      
      {/* Visual Asset Preview */}
      <div className="w-full h-56 relative border-b border-[#D4AF37]/30 overflow-hidden">
        <div className="absolute inset-0 bg-[#D4AF37] blur-2xl opacity-20 mix-blend-screen scale-150 group-hover:opacity-40 transition-opacity"></div>
        <img 
            src={imageUrl} 
            alt={item.title} 
            className="w-full h-full object-cover rounded-none group-hover:scale-105 transition-transform duration-500 relative z-10" 
            onError={(e) => { e.target.src = '/images/fallback.jpg'; }} 
        />
      </div>

      <div className="p-6 flex-1 flex flex-col bg-transparent">
          <h3 className="text-xl font-bold font-display text-[#FFD700] mb-2 leading-tight uppercase tracking-widest">{item.title}</h3>
          
          <p className="inline-block self-start bg-[#E3F2FD] text-blue-800 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm border border-blue-100">
            {item.category}
          </p>
          
          <p className="font-serif text-[1.1rem] text-[#FFFDD0] italic font-medium leading-relaxed mb-6">
            "{item.content}"
          </p>

          <button 
             onClick={handleDownloadPDF}
             className="mt-auto w-full flex justify-center items-center gap-3 px-6 py-4 bg-[#800000] border border-[#FFD700]/50 text-[#FFD700] uppercase font-display tracking-widest text-sm font-bold rounded-sm hover:bg-[#990000] hover:-translate-y-1 transition-all shadow-[0_4px_15px_rgba(128,0,0,0.6),inset_0_2px_10px_rgba(255,215,0,0.1)]"
          >
             <svg className="w-5 h-5 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
             Download for Print
          </button>
      </div>
    </div>
  );
}
