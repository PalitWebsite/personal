'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-[#050505] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[3/4] w-full max-w-md mx-auto md:mr-auto rounded-sm overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/20 z-10 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20" />
            <Image
              src="https://picsum.photos/seed/portrait/800/1000"
              alt="Palit"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex flex-col space-y-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tighter text-[#F9FAF8]"
            >
              He doesn&apos;t just market brands. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 font-serif italic pb-1">He engineers digital dominance.</span>
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-white/60 font-light leading-relaxed text-lg"
            >
              <p>
                As one of India&apos;s Top 10 Digital Marketers and a globally respected AI-first SEO consultant, 
                my philosophy is simple: attention is the new currency, and trust is the ultimate conversion engine.
              </p>
              <p>
                From operating deep in the startup trenches to architecting billion-dollar brand visibility 
                strategies, I&apos;ve built growth systems that bypass algorithms and tap directly into human psychology 
                and generative search patterns.
              </p>
              <p className="text-white border-l border-blue-500/50 pl-6 py-2 bg-gradient-to-r from-blue-900/10 to-transparent italic font-serif">
                &quot;The future of search doesn&apos;t just belong to those who optimize. It belongs to those who possess true Authority.&quot;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a href="#about-more" className="text-[11px] uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-white text-[#F9FAF8] transition-colors flex items-center w-max gap-2 group">
                Read Full Story 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
