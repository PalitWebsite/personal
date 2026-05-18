'use client';

import { motion } from 'motion/react';

const logos = [
  "FORBES", "TECHCRUNCH", "YOURSTORY", "ENTREPRENEUR", "GQ", "VOGUE"
];

export default function Trust() {
  return (
    <section className="relative z-10 py-12 flex items-center px-6 md:px-10 bg-transparent border-b border-white/5">
      <div className="flex flex-col md:flex-row items-center gap-8 w-full max-w-7xl mx-auto">
        <span className="text-[10px] uppercase tracking-widest text-white/40 whitespace-nowrap hidden md:block">Featured In:</span>
        <div className="flex-grow flex flex-wrap justify-around items-center gap-6 opacity-40 grayscale contrast-150 w-full">
          <div className="font-black italic text-xl">Forbes</div>
          <div className="font-serif font-bold text-xl">Entrepreneur</div>
          <div className="font-sans font-black text-xl">HackerNoon</div>
          <div className="font-mono font-bold text-xl">BUSINESS</div>
          <div className="font-sans font-light tracking-tighter text-xl">FAST COMPANY</div>
        </div>
        <div className="hidden md:block h-12 w-px bg-white/5 mx-6"></div>
        <div className="flex items-center gap-6 md:ml-auto w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
          <div className="text-left md:text-right">
            <div className="text-xs font-bold text-[#F9FAF8]">50+ Brands Scaled</div>
            <div className="text-[9px] text-white/40 uppercase tracking-tighter italic">Global Dominance</div>
          </div>
          <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>
    </section>
  );
}
