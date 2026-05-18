'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-40 relative bg-[#050505] overflow-hidden border-b border-white/5">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] z-10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-blue-900/20 blur-[120px] rounded-[100%]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold block mb-6">Execution & Strategy</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
            <span className="block text-[#F9FAF8]">Ready to Build a Brand</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 font-serif italic pb-2 mt-2">Google Can&apos;t Ignore?</span>
          </h2>
          
          <p className="text-lg text-white/60 font-light max-w-2xl mx-auto mb-16">
            Accepting select enterprise clients and ambitious founders for Q4.
          </p>

          <a 
            href="mailto:palit.website@gmail.com" 
            className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-black font-bold text-xs tracking-widest uppercase overflow-hidden hover:bg-gray-200 transition-colors"
          >
            <span className="relative z-10 flex items-center gap-3">
              Book a Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-blue-100 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
